import React from 'react';
import { useDb } from '../context/DbContext';
import { Settings, Scale, ToggleLeft, ToggleRight, Database, Cpu, HardDrive } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { rules, toggleRule } = useDb();

  return (
    <div className="space-y-6">
      {/* Overview */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-2">
        <h3 className="text-sm font-extrabold text-slate-900 uppercase">System Administration Config</h3>
        <p className="text-xs text-slate-500 leading-relaxed font-medium">
          Manage system configurations, automated rules, blockchain endpoints, and central bank integrations.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        
        {/* Section 1: Auditing Integrity Rules */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
          <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-3">
            <Scale className="w-4.5 h-4.5 text-blue-900" />
            Automated Auditing Policies
          </h4>

          <div className="space-y-3.5">
            {rules.map((rule) => (
              <div 
                key={rule.id}
                onClick={() => toggleRule(rule.id)}
                className={`p-3 border rounded-lg transition-all cursor-pointer flex justify-between items-start gap-3 ${
                  rule.isEnabled 
                    ? 'border-blue-200 bg-blue-50/15' 
                    : 'border-slate-200 bg-slate-50/50 opacity-70'
                }`}
              >
                <div className="space-y-1">
                  <h5 className={`text-xs font-extrabold ${rule.isEnabled ? 'text-blue-950' : 'text-slate-550'}`}>
                    {rule.name}
                  </h5>
                  <p className="text-[10px] text-slate-400 leading-snug">{rule.description}</p>
                </div>
                <button className="flex-shrink-0 mt-0.5">
                  {rule.isEnabled ? (
                    <ToggleRight className="w-9 h-6 text-blue-600" />
                  ) : (
                    <ToggleLeft className="w-9 h-6 text-slate-450" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: simulated API and Nodes configurations */}
        <div className="space-y-6">
          
          {/* Central Banking PFMS Config */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
            <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <HardDrive className="w-4.5 h-4.5 text-blue-900" />
              Nodal PFMS Sandbox Parameters
            </h4>

            <div className="space-y-3 text-xs font-semibold text-slate-650">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">PFMS Simulated Endpoint</span>
                <input 
                  type="text" 
                  value="https://api.pfms.gov.in/sandbox/v3/disburse" 
                  disabled
                  className="w-full px-3 py-1.5 border border-slate-200 bg-slate-50 text-slate-500 rounded-lg font-mono text-[10px]" 
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">UTR Dispatch Mask</span>
                <input 
                  type="text" 
                  value="SBINR2026[YY][MM][DD]###############" 
                  disabled
                  className="w-full px-3 py-1.5 border border-slate-200 bg-slate-50 text-slate-500 rounded-lg font-mono text-[10px]" 
                />
              </div>
            </div>
          </div>

          {/* Blockchain Node details */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
            <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <Cpu className="w-4.5 h-4.5 text-blue-900" />
              Algorand Ledger RPC Anchor
            </h4>

            <div className="space-y-3 text-xs font-semibold text-slate-650">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Algod Indexer RPC URL</span>
                <input 
                  type="text" 
                  value="https://mainnet-api.algonode.cloud:443" 
                  disabled
                  className="w-full px-3 py-1.5 border border-slate-200 bg-slate-50 text-slate-500 rounded-lg font-mono text-[10px]" 
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Consensus Anchor Threshold</span>
                <input 
                  type="text" 
                  value="Double-encrypted SHA-256 header validation" 
                  disabled
                  className="w-full px-3 py-1.5 border border-slate-200 bg-slate-50 text-slate-500 rounded-lg" 
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
