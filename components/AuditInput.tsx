import React, { useState } from 'react';

interface AuditInputProps {
  onAnalyze: (code: string, address: string) => void;
  isLoading: boolean;
}

const AuditInput: React.FC<AuditInputProps> = ({ onAnalyze, isLoading }) => {
  const [address, setAddress] = useState('');
  const [code, setCode] = useState('');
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
    <div className="w-full bg-white border border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h2 className="text-3xl font-serif font-medium">Contract Details</h2>
        <button 
          onClick={toggleDemo}
          type="button"
          className="font-mono text-xs uppercase tracking-wider border-b border-black pb-0.5 hover:text-gray-600 transition-colors"
        >
          {useDemo ? "Clear Demo Data" : "Load Vulnerable Demo Code"}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2">
            Contract Address (Mainnet/Alfajores)
          </label>
          <input
            type="text"
            className="w-full bg-transparent border-b-2 border-black/20 focus:border-black px-0 py-3 text-lg font-mono focus:outline-none transition-colors placeholder-gray-400"
            placeholder="0x..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2">
            Source Code
          </label>
          <div className="relative">
            <textarea
              className="w-full h-64 bg-gray-50 border border-black rounded-none p-4 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-black transition-all resize-y"
              placeholder="// Paste Solidity code here..."
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="pt-6">
          <button
            type="submit"
            disabled={isLoading || (!code && !useDemo)}
            className={`w-full py-4 px-6 rounded-full font-bold text-lg transition-all transform hover:-translate-y-1 hover:shadow-lg
              ${isLoading || (!code && !useDemo) 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-black text-[#FCFF52]'
              }`}
          >
            {isLoading ? 'Processing...' : 'Verify Contract'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AuditInput;