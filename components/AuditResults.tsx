import React from 'react';
import { AuditReport } from '../types';
import RadialScore from './RadialScore';

interface AuditResultsProps {
  report: AuditReport;
  onReset: () => void;
}

const AuditResults: React.FC<AuditResultsProps> = ({ report, onReset }) => {
  return (
    <div className="w-full animate-fade-in-up space-y-12">
      {/* Header Card */}
      <div className="bg-white border border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div className="flex-shrink-0">
          <RadialScore score={report.trustScore} />
        </div>
        <div className="flex-grow text-center md:text-left">
          <div className="inline-block px-3 py-1 bg-[#FCFF52] border border-black rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Audit Report
          </div>
          <h2 className="text-4xl font-serif font-medium mb-4">{report.contractName || "Unknown Contract"}</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6 border-l-2 border-black pl-4">
            {report.summary}
          </p>
          <button 
            onClick={onReset}
            className="text-sm font-bold border-b-2 border-black hover:bg-black hover:text-white transition-all px-1"
          >
            ← Analyze Another Contract
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Security Checks */}
        <div>
          <h3 className="text-2xl font-serif italic mb-6 border-b border-black pb-2">
            Security Vulnerabilities
          </h3>
          <div className="space-y-4">
            {report.securityChecks.map((check, idx) => (
              <div key={idx} className="bg-white border border-black p-5 relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                    check.status === 'Pass' ? 'bg-emerald-500' : 
                    check.status === 'Fail' ? 'bg-rose-500' : 'bg-amber-400'
                  }`} 
                />
                <div className="flex justify-between items-start mb-2 pl-3">
                  <span className="font-bold text-lg">{check.name}</span>
                  <span className={`text-xs px-2 py-1 border border-black rounded-md font-mono font-bold uppercase
                    ${check.status === 'Pass' ? 'bg-emerald-100' : 
                      check.status === 'Fail' ? 'bg-rose-100' : 'bg-amber-100'}`}>
                    {check.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 pl-3 leading-relaxed">{check.details}</p>
                {check.status !== 'Pass' && (
                  <div className="mt-3 pl-3 text-xs font-bold text-rose-600 uppercase tracking-wide">
                    Severity: {check.severity}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Celo Compliance */}
        <div>
          <h3 className="text-2xl font-serif italic mb-6 border-b border-black pb-2">
            Celo Ecosystem
          </h3>
          <div className="space-y-4">
            {report.celoChecks.map((check, idx) => (
              <div key={idx} className="bg-white border border-black p-5 group hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-lg">{check.name}</span>
                  <div className="flex items-center">
                     {check.status === 'Compliant' ? (
                       <span className="flex items-center justify-center w-6 h-6 bg-black text-[#FCFF52] rounded-full text-sm">✓</span>
                     ) : (
                       <span className="text-xs px-2 py-1 bg-gray-100 border border-gray-300 rounded text-gray-500 font-mono uppercase">
                         {check.status === 'Non-Compliant' ? 'Missing' : 'Partial'}
                       </span>
                     )}
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{check.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditResults;