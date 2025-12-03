import React, { useState } from 'react';

interface AuditInputProps {
  onAnalyze: (code: string, address: string) => void;
  isLoading: boolean;
}

const AuditInput: React.FC<AuditInputProps> = ({ onAnalyze, isLoading }) => {
  const [address, setAddress] = useState('');
  const [code, setCode] = useState('');
  // We include a default simplistic faulty contract for demo purposes
  const [useDemo, setUseDemo] = useState(false);

  const demoCode = `pragma solidity ^0.8.0;

contract VulnerableCeloVault {
    mapping(address => uint) public balances;
    
    // CELO/cUSD Fake Interface
    function transfer(address to, uint amount) external returns (bool) {}

    function deposit() public payable {
        balances[msg.sender] += msg.value;
    }

    // VULNERABILITY: Reentrancy
    function withdraw(uint _amount) public {
        require(balances[msg.sender] >= _amount);
        
        (bool sent, ) = msg.sender.call{value: _amount}("");
        require(sent, "Failed to send Ether");

        balances[msg.sender] -= _amount;
    }
    
    // MISSING: No Celo Fee Currency Handler
}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze(useDemo ? demoCode : code, address);
  };

  const toggleDemo = () => {
    setUseDemo(!useDemo);
    if (!useDemo) {
      setCode(demoCode);
      setAddress('0x1234...demo');
    } else {
      setCode('');
      setAddress('');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">Contract Details</h2>
        <button 
          onClick={toggleDemo}
          type="button"
          className="text-xs text-emerald-400 hover:text-emerald-300 underline"
        >
          {useDemo ? "Clear Demo Data" : "Load Vulnerable Demo Code"}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">
            Contract Address (Celo Mainnet/Alfajores)
          </label>
          <input
            type="text"
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            placeholder="0x..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">
            Source Code
          </label>
          <div className="relative">
            <textarea
              className="w-full h-64 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm font-mono text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-y"
              placeholder="// Paste Solidity code here..."
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            * For this MVP, please paste the raw source code directly as fetching from private GitHub repos is restricted in the browser.
          </p>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading || (!code && !useDemo)}
            className={`w-full py-3 px-6 rounded-lg font-bold text-white transition-all transform hover:scale-[1.01] active:scale-[0.99]
              ${isLoading || (!code && !useDemo) 
                ? 'bg-slate-600 cursor-not-allowed opacity-50' 
                : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-lg shadow-emerald-500/20'
              }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Smart Contract...
              </span>
            ) : (
              'Verify Contract'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AuditInput;