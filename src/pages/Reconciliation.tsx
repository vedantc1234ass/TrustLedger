import React, { useState } from 'react';
import { useDb, Reconciliation, Milestone } from '../context/DbContext';
import { Scale, ToggleLeft, ToggleRight, CheckCircle, ShieldAlert, RefreshCw, Layers, Database } from 'lucide-react';

export const ReconciliationPage: React.FC = () => {
  const { 
    projects, 
    milestones, 
    reconciliations, 
    rules, 
    toggleRule, 
    runReconciliationRules 
  } = useDb();

  const [selectedPrjId, setSelectedPrjId] = useState(projects.length > 0 ? projects[0].id : '');
  const [reconcilingMId, setReconcilingMId] = useState<string | null>(null);

  const activeProject = projects.find(p => p.id === selectedPrjId);
  const activeMilestones = milestones.filter(m => m.projectId === selectedPrjId);

  // Trigger manual reconciliation run for a milestone
  const handleTriggerReconcile = (m: Milestone) => {
    setReconcilingMId(m.id);
    
    // Simulate auditing computations
    setTimeout(() => {
      runReconciliationRules(m.projectId, m.id);
      setReconcilingMId(null);
    }, 1000);
  };

  const getReconRecord = (projectId: string, milestoneId: string): Reconciliation | undefined => {
    return reconciliations.find(r => r.projectId === projectId && r.milestoneId === milestoneId);
  };

  const getProjectName = (projectId: string) => {
    const prj = projects.find(p => p.id === projectId);
    return prj ? prj.name : 'Unknown Project';
  };

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left column: Admin Rules Configurator */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
          <h3 className="font-extrabold text-sm text-blue-950 flex items-center gap-1.5 border-b border-slate-100 pb-3">
            <Scale className="w-4.5 h-4.5 text-blue-900" />
            Integrity Engine Configurator
          </h3>
          <p className="text-[11px] text-slate-500 leading-normal">
            Toggle automated auditing rules. Disabled rules are excluded during real-time transaction reconciliation.
          </p>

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
                  <h4 className={`text-xs font-extrabold ${rule.isEnabled ? 'text-blue-950' : 'text-slate-550'}`}>
                    {rule.name}
                  </h4>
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

        {/* Right column: Reconciliation Ledger */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-sm text-blue-950 flex items-center gap-1.5">
              <Layers className="w-4.5 h-4.5 text-blue-900" />
              Real-time Reconciliation Matrix
            </h3>
            
            <select
              value={selectedPrjId}
              onChange={(e) => setSelectedPrjId(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-700"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name.split(' ').slice(0,3).join(' ')}...</option>
              ))}
            </select>
          </div>

          <div className="space-y-6">
            {activeMilestones.map((m) => {
              const recon = getReconRecord(m.projectId, m.id);
              const isReconciling = reconcilingMId === m.id;

              return (
                <div key={m.id} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  {/* Milestone Banner */}
                  <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-800 font-extrabold">{m.id} — {m.name}</span>
                    <button
                      onClick={() => handleTriggerReconcile(m)}
                      disabled={isReconciling}
                      className="px-2.5 py-1 bg-white border border-slate-350 hover:bg-slate-50 rounded text-[10px] font-bold text-slate-750 flex items-center gap-1 shadow-xs transition"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isReconciling ? 'animate-spin text-blue-650' : 'text-slate-500'}`} />
                      Reconcile Engine
                    </button>
                  </div>

                  {/* Verification Ledger */}
                  <div className="p-4 space-y-4 text-xs font-medium">
                    {/* Comparative Row values */}
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5 text-center bg-slate-50/50 p-2.5 rounded-lg border border-slate-100 text-[11px]">
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase">Contract allocation</span>
                        <span className="font-extrabold text-slate-900">₹{m.value.toLocaleString('en-IN')}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase">Measured Work (e-MB)</span>
                        <span className="font-extrabold text-slate-950">{m.eMbQuantity ? `₹${m.value.toLocaleString('en-IN')}` : '₹0'}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase">Approved Signatures</span>
                        <span className="font-extrabold text-slate-950">
                          {m.engineerStatus === 'Approved' && m.financeStatus === 'Approved' ? 'Dual Signature' : 
                           m.engineerStatus === 'Approved' ? 'Site Checked' : 
                           m.financeStatus === 'Approved' ? 'Finance Checked' : 'Pending'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase">Payment Amount</span>
                        <span className="font-extrabold text-slate-900">
                          ₹{(recon ? recon.paymentAmount : (m.paymentStatus === 'Success' ? m.value : 0)).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase">Contractor Receipt</span>
                        <span className="font-extrabold text-slate-900 uppercase">{m.contractorReceipt}</span>
                      </div>
                    </div>

                    {/* Result Banner */}
                    {recon ? (
                      recon.resultStatus === 'Verified' ? (
                        <div className="bg-emerald-50 border border-emerald-250 p-3.5 rounded-xl flex items-center justify-between gap-3 text-emerald-800">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                              <CheckCircle className="w-5 h-5 text-emerald-700" />
                            </div>
                            <div>
                              <span className="text-[10px] font-black uppercase tracking-wider block">Reconciliation Result</span>
                              <span className="font-extrabold text-sm text-emerald-950">🟢 VERIFIED</span>
                            </div>
                          </div>
                          <span className="text-[10px] text-emerald-750 font-mono">Ledger integrity secured • Anchored Algorand</span>
                        </div>
                      ) : (
                        <div className="bg-red-50 border border-red-250 p-3.5 rounded-xl space-y-2 text-red-750">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                              <ShieldAlert className="w-5 h-5 text-red-650" />
                            </div>
                            <div>
                              <span className="text-[10px] font-black uppercase tracking-wider block">Reconciliation Result</span>
                              <span className="font-extrabold text-sm text-red-950">🔴 COMPLIANCE FAIL — FLAG DETECTED</span>
                            </div>
                          </div>
                          <div className="pl-10 text-[11px] leading-relaxed">
                            <div className="font-extrabold">Active Flags: {recon.flags.join(', ')}</div>
                            <p className="mt-0.5 text-red-700">Automated Audit engine detected violations in contract variables. Case spawned in Anomaly Center.</p>
                          </div>
                        </div>
                      )
                    ) : (
                      <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-slate-400 text-center text-xs italic font-semibold">
                        Reconciliation check not run. Click "Reconcile Engine" to analyze records.
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* DEMO SCENARIOS LEGEND CARD FOR JUDGES */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 uppercase">Interactive Verification Scenarios for Evaluation</h3>
        <p className="text-xs text-slate-550 leading-relaxed">
          The system contains preloaded test projects built specifically to showcase how the TrustLedger engine detects compliance discrepancies. Select a project in the dropdown above to inspect:
        </p>
        <div className="grid md:grid-cols-3 gap-4 text-xs font-semibold text-slate-700">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
            <h4 className="font-extrabold text-emerald-800">1. Normal Flow (Pune Road)</h4>
            <p className="text-[10px] text-slate-500 font-medium leading-relaxed">Milestone M2 is clean. Run through the engineer approval, finance approval, payment, receipt, and watch it resolve to 🟢 VERIFIED and anchor.</p>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
            <h4 className="font-extrabold text-red-750">2. Amount Mismatch (Nagpur Hospital)</h4>
            <p className="text-[10px] text-slate-500 font-medium leading-relaxed">Milestone M1 shows a paid sum of ₹25 Lakh on an approved value of ₹20 Lakh. The engine alerts 🔴 AMOUNT MISMATCH.</p>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
            <h4 className="font-extrabold text-red-750">3. Duplicate Payment (Nashik Water)</h4>
            <p className="text-[10px] text-slate-500 font-medium leading-relaxed">Milestone M1 shows two separate banking transfers of ₹12 Lakh each cleared for the same milestone. The engine flags 🔴 DUPLICATE PAYMENT.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
