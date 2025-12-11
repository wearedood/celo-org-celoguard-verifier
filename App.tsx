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
    <div className="min-h-screen bg-[#FCFF52] text-black p-4 md:p-8 flex flex-col">
      {/* Decorative lines/grid similar to Celo poster style */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10" 
           style={{
             backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', 
             backgroundSize: '40px 40px'
           }}>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full flex-grow">
        <header className="mb-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-black pb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#FCFF52] rounded-full"></div>
                </div>
                <span className="font-mono text-xs uppercase tracking-widest font-bold">Smart Contract Audit</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-serif font-medium leading-tight">
                CeloGuard <span className="italic">Verifier</span>
              </h1>
            </div>
            <p className="max-w-xs text-sm font-medium mt-4 md:mt-0 leading-relaxed">
              Automated security auditing and compliance verification for the Celo ecosystem.
            </p>
          </div>
        </header>

        <main>
          {appState === AppState.IDLE && (
            <div className="animate-fade-in">
              <AuditInput onAnalyze={handleAnalyze} isLoading={false} />
              
              <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-black">
                <div className="p-8 border-b md:border-b-0 md:border-r border-black hover:bg-white transition-colors">
                  <div className="w-10 h-10 mb-4 bg-black text-[#FCFF52] rounded-full flex items-center justify-center text-xl">⚡</div>
                  <h3 className="text-2xl font-serif mb-2">Instant Analysis</h3>
                  <p className="text-sm opacity-80">Powered by Gemini 2.5 Flash for rapid static code analysis.</p>
                </div>
                <div className="p-8 border-b md:border-b-0 md:border-r border-black hover:bg-white transition-colors">
                  <div className="w-10 h-10 mb-4 bg-black text-[#FCFF52] rounded-full flex items-center justify-center text-xl">◎</div>
                  <h3 className="text-2xl font-serif mb-2">Celo Compliant</h3>
                  <p className="text-sm opacity-80">Checks for Mento stablecoins and custom fee currencies.</p>
                </div>
                <div className="p-8 hover:bg-white transition-colors">
                  <div className="w-10 h-10 mb-4 bg-black text-[#FCFF52] rounded-full flex items-center justify-center text-xl">🛡</div>
                  <h3 className="text-2xl font-serif mb-2">Trust Scoring</h3>
                  <p className="text-sm opacity-80">Weighted security score to help users assess risk.</p>
                </div>
              </div>
              
              {/* Decorative border bottom for grid */}
              <div className="hidden md:block border-t border-black"></div>
            </div>
          )}

          {appState === AppState.ANALYZING && (
             <div className="flex flex-col items-center justify-center py-32">
               <div className="relative w-24 h-24 mb-8">
                 <div className="absolute inset-0 border-4 border-black/20 rounded-full"></div>
                 <div className="absolute inset-0 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
               </div>
               <h2 className="text-3xl font-serif font-medium">Auditing Smart Contract...</h2>
               <p className="font-mono text-sm mt-4 uppercase tracking-wider">Please wait while we verify</p>
             </div>
          )}

          {appState === AppState.COMPLETE && report && (
            <AuditResults report={report} onReset={reset} />
          )}

          {appState === AppState.ERROR && (
            <div className="max-w-2xl mx-auto bg-white border border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center">
              <h2 className="text-3xl font-serif font-medium mb-4 text-rose-600">Analysis Failed</h2>
              <p className="mb-8 font-mono text-sm">{error}</p>
              <button 
                onClick={reset}
                className="px-8 py-3 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform"
              >
                Try Again
              </button>
            </div>
          )}
        </main>
      </div>

      <footer className="mt-auto pt-20 pb-8 text-center border-t border-black/10">
        <p className="font-serif italic text-lg mb-2">Powered by Celo & Dood</p>
        <p className="text-xs opacity-50 uppercase tracking-widest">
          Disclaimer: AI Static Analysis • Not a professional audit
        </p>
      </footer>
    </div>
  );
}

export default App;