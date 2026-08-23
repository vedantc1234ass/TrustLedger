import React, { useState } from 'react';
import { useDb, Project } from '../context/DbContext';
import { Search, Globe, ShieldCheck, Database, MapPin, BadgeCheck, FileText } from 'lucide-react';

export const PublicTransparency: React.FC = () => {
  const { projects, milestones, auditRecords } = useDb();

  const [search, setSearch] = useState('');
  const [selectedPrj, setSelectedPrj] = useState<Project | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;

    const found = projects.find(p => 
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.tenderId.toLowerCase().includes(search.toLowerCase()) ||
      p.name.toLowerCase().includes(search.toLowerCase())
    );

    if (found) {
      setSelectedPrj(found);
    } else {
      alert("No public project matching that query was found.");
    }
  };

  const selectQuickProject = (p: Project) => {
    setSelectedPrj(p);
    setSearch(p.id);
  };

  const getProjectMilestones = (projectId: string) => {
    return milestones.filter(m => m.projectId === projectId).sort((a, b) => a.id.localeCompare(b.id));
  };

  const getBlockchainStatus = (projectId: string, milestoneId: string) => {
    const record = auditRecords.find(a => a.projectId === projectId && a.milestoneId === milestoneId);
    return record ? { status: 'Anchored', tx: record.txId } : { status: 'Unanchored', tx: '' };
  };

  return (
    <div className="space-y-6">
      {/* Transparency Header Indicator */}
      <div className="bg-emerald-50 border border-emerald-250 p-5 rounded-2xl flex items-center justify-between gap-4">
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-700 animate-pulse" />
            <h3 className="text-base font-extrabold text-emerald-950">Public Transparency Portal</h3>
          </div>
          <p className="text-xs text-emerald-800 leading-relaxed font-medium">
            This dashboard enables citizens to audit public construction projects. In compliance with data safety regulations, personal bank coordinates, vendor account details, and internal anomaly auditing parameters are encrypted and redacted.
          </p>
        </div>
        <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
          Public View Only
        </span>
      </div>

      {/* Main Search Panel */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-6">
        <div className="text-center max-w-lg mx-auto space-y-3">
          <h4 className="text-sm font-extrabold text-slate-800">Lookup Public Infrastructure Works</h4>
          
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Enter Tender ID, Project ID or Keyword (e.g. Pune)..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-semibold"
              />
            </div>
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-750 text-white text-xs font-bold py-2 px-4 rounded-lg shadow-sm transition"
            >
              Audit Search
            </button>
          </form>
        </div>

        {/* Quick links */}
        <div className="border-t border-slate-100 pt-4 text-center">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2">Frequently Audited Projects</span>
          <div className="flex flex-wrap justify-center gap-2">
            {projects.slice(0, 3).map((p) => (
              <button
                key={p.id}
                onClick={() => selectQuickProject(p)}
                className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold rounded-lg border border-slate-250 transition"
              >
                {p.name.split(' ').slice(0, 2).join(' ')} ({p.id})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Detail Card */}
      {selectedPrj ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6 animate-fadeIn">
          
          {/* Headline details */}
          <div className="border-b border-slate-100 pb-4 flex flex-wrap justify-between items-start gap-4">
            <div className="space-y-1">
              <span className="text-[9px] bg-slate-100 text-slate-500 font-extrabold px-1.5 py-0.5 rounded uppercase">
                Tender: {selectedPrj.tenderId}
              </span>
              <h3 className="text-base font-extrabold text-slate-900">{selectedPrj.name}</h3>
              <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{selectedPrj.location}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-right">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Contract Budget</span>
                <span className="text-sm font-black text-slate-900">₹{selectedPrj.contractValue.toLocaleString('en-IN')}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Public Funds Paid</span>
                <span className="text-sm font-black text-emerald-850">₹{selectedPrj.paidAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-450 font-bold uppercase block">Physical Road progress</span>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${selectedPrj.completionPercentage}%` }}></div>
                </div>
                <span className="text-xs font-black text-slate-800">{selectedPrj.completionPercentage}%</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] text-slate-450 font-bold uppercase block">Milestones Completed</span>
              <p className="text-xs font-extrabold text-slate-800 mt-1">
                {selectedPrj.completedMilestones} / {selectedPrj.totalMilestones} Completed Packages
              </p>
            </div>

            <div>
              <span className="text-[10px] text-slate-450 font-bold uppercase block">Public Audit integrity</span>
              <span className="inline-block mt-1 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                🛡️ Algorand Certified
              </span>
            </div>
          </div>

          {/* Milestones Audit Trail checklist for the public */}
          <div className="space-y-4 pt-4 border-t border-slate-150">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Milestone Verification Status Table</h4>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px] font-medium text-slate-700">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
                    <th className="py-2.5 px-4">Milestone</th>
                    <th className="py-2.5 px-4 text-right">Sanctioned Value</th>
                    <th className="py-2.5 px-4 text-center">Work Checked</th>
                    <th className="py-2.5 px-4 text-center">Payment Status</th>
                    <th className="py-2.5 px-4">Verification Ledger</th>
                    <th className="py-2.5">Blockchain Anchor TX ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {getProjectMilestones(selectedPrj.id).map((m) => {
                    const block = getBlockchainStatus(selectedPrj.id, m.id);

                    return (
                      <tr key={m.id} className="hover:bg-slate-50/50 transition">
                        <td className="py-3 px-4 font-bold text-slate-900">{m.name}</td>
                        <td className="py-3 px-4 text-right font-extrabold text-slate-900">₹{m.value.toLocaleString('en-IN')}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                            m.engineerStatus === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {m.engineerStatus === 'Approved' ? 'Verified' : 'Pending'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                            m.paymentStatus === 'Success' ? 'bg-emerald-105 text-emerald-800' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {m.paymentStatus === 'Success' ? 'Disbursed' : 'Awaiting Work'}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-bold">
                          <span className={`${
                            m.reconciliationStatus === 'Verified' ? 'text-emerald-700' : 
                            m.reconciliationStatus === 'Flagged' ? 'text-red-700' : 'text-slate-450'
                          }`}>
                            ● {m.reconciliationStatus}
                          </span>
                        </td>
                        <td className="py-3 font-mono text-[10px] text-slate-500">
                          {block.status === 'Anchored' ? (
                            <div className="flex items-center gap-1 text-emerald-700 font-bold">
                              <Database className="w-3.5 h-3.5 text-emerald-600" />
                              <span title={block.tx}>{block.tx.slice(0, 15)}...</span>
                            </div>
                          ) : (
                            <span className="text-slate-400 italic">Unanchored</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-2">
          <FileText className="w-12 h-12 text-slate-200" />
          <p className="text-xs font-semibold">Search for a project above or click a frequently audited suggestion to view public details.</p>
        </div>
      )}
    </div>
  );
};
