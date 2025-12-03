import React from 'react';
import { AuditReport } from '../types';
import RadialScore from './RadialScore';

interface AuditResultsProps {
  report: AuditReport;
  onReset: () => void;
}

const AuditResults: React.FC<AuditResultsProps> = ({ report, onReset }) => {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-fade-in-up">
      {/* Header Card */}
      <div className="bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-700 flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-shrink-0">
          <RadialScore score={report.trustScore} />
        </div>
        <div className="flex-grow text-center md:text-left">
          <h2 className="text-2xl font-bold text-white mb-2">{report.contractName || "Unknown Contract"}</h2>
          <p className="text-slate-400 mb-4">{report.summary}</p>
          <button 
            onClick={onReset}
            className="text-sm px-4 py-2 rounded-md bg-slate-700 hover:bg-slate-600 text-white transition-colors"
          >
            Analyze Another Contract
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Security Checks */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Security Vulnerabilities
          </h3>
          <div className="space-y-4">
            {report.securityChecks.map((check, idx) => (
              <div key={idx} className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-slate-200">{check.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full font-bold
                    ${check.status === 'Pass' ? 'bg-emerald-500/10 text-emerald-400' : 
                      check.status === 'Fail' ? 'bg-rose-500/10 text-rose-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                    {check.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-slate-400">{check.details}</p>
                {check.status !== 'Pass' && (
                  <div className="mt-2 text-xs font-mono text-rose-400">
                    Severity: {check.severity}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Celo Compliance */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fillOpacity="0"/>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
              <circle cx="12" cy="12" r="4" fill="currentColor" className="text-yellow-400"/>
            </svg>
            Celo Ecosystem Compliance
          </h3>
          <div className="space-y-4">
            {report.celoChecks.map((check, idx) => (
              <div key={idx} className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-slate-200">{check.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full font-bold
                    ${check.status === 'Compliant' ? 'bg-emerald-500/10 text-emerald-400' : 
                      check.status === 'Non-Compliant' ? 'bg-slate-600 text-slate-300' : 'bg-blue-500/10 text-blue-400'}`}>
                    {check.status === 'Compliant' ? 'COMPLIANT' : 'MISSING'}
                  </span>
                </div>
                <p className="text-sm text-slate-400">{check.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditResults;