import React, { useState } from 'react';
import AuditInput from './components/AuditInput';
import AuditResults from './components/AuditResults';
import { analyzeContract } from './services/geminiService';
import { AppState, AuditReport } from './types';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [report, setReport] = useState<AuditReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (code: string, address: string) => {
    setAppState(AppState.ANALYZING);
    setError(null);

    try {
      // In a real production app, we would use an Env var, but for this contained demo structure,
      // we rely on the process.env.API_KEY being injected by the build/runtime environment.
      // If running locally, you must ensure your bundler (Vite/Webpack) injects this.
      const apiKey = process.env.API_KEY || ''; 
      
      if (!apiKey) {
        throw new Error("API Key configuration missing. Please ensure process.env.API_KEY is available.");
      }

      const result = await analyzeContract(code, apiKey);
      setReport(result);
      setAppState(AppState.COMPLETE);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during analysis.");
      setAppState(AppState.ERROR);
    }
  };

  const reset = () => {
    setAppState(AppState.IDLE);
    setReport(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 p-4 md:p-8">
      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-slate-800 border border-slate-700 shadow-xl">
            <span className="text-2xl mr-2">🛡️</span>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-300">
              CeloGuard Verifier
            </h1>
          </div>
          <p className="text-slate-400 max-w-xl mx-auto">
            Automated security auditing and compliance verification for Celo smart contracts.
          </p>
        </header>

        <main>
          {appState === AppState.IDLE && (
            <div className="animate-fade-in">
              <AuditInput onAnalyze={handleAnalyze} isLoading={false} />
              
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
                  <div className="text-emerald-400 font-bold mb-2">Instant Analysis</div>
                  <p className="text-sm text-slate-400">Powered by Gemini 2.5 Flash for rapid static code analysis.</p>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
                  <div className="text-emerald-400 font-bold mb-2">Celo Compliance</div>
                  <p className="text-sm text-slate-400">Checks for Mento stablecoins and custom fee currencies.</p>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
                  <div className="text-emerald-400 font-bold mb-2">Trust Scoring</div>
                  <p className="text-sm text-slate-400">Weighted security score to help users assess risk.</p>
                </div>
              </div>
            </div>
          )}

          {appState === AppState.ANALYZING && (
             <div className="animate-pulse flex flex-col items-center justify-center py-20">
               <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-6"></div>
               <h2 className="text-xl font-semibold text-white">Auditing Smart Contract...</h2>
               <p className="text-slate-400 mt-2">Checking for Reentrancy, Access Control, and Celo Standards.</p>
             </div>
          )}

          {appState === AppState.COMPLETE && report && (
            <AuditResults report={report} onReset={reset} />
          )}

          {appState === AppState.ERROR && (
            <div className="max-w-2xl mx-auto bg-rose-500/10 border border-rose-500/30 rounded-xl p-6 text-center">
              <h2 className="text-xl font-bold text-rose-400 mb-2">Analysis Failed</h2>
              <p className="text-slate-300 mb-6">{error}</p>
              <button 
                onClick={reset}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </main>

        <footer className="mt-20 text-center text-xs text-slate-500 pb-8">
          <p>Powered by Celo & Dood</p>
          <p className="mt-1 opacity-50">Disclaimer: This tool uses AI for static analysis and does not replace a professional manual audit.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;