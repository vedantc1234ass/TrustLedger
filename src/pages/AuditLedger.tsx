import React, { useState } from 'react';
import { useDb, AuditRecord } from '../context/DbContext';
import { Database, ShieldCheck, ShieldAlert, Cpu, Search, Check, RefreshCw, AlertTriangle } from 'lucide-react';
import { generateSHA256 } from '../context/DbContext';

export const AuditLedger: React.FC = () => {
  const { auditRecords, verifyRecordIntegrity, projects } = useDb();

  const [search, setSearch] = useState('');
  const [checkingId, setCheckingId] = useState<string | null>(null);
  
  // State to simulate tampered records locally
  const [tamperedIds, setTamperedIds] = useState<Record<string, boolean>>({});

  // Filter audit records
  const filteredAudit = auditRecords.filter(a => {
    const prj = projects.find(p => p.id === a.projectId);
    return a.id.toLowerCase().includes(search.toLowerCase()) ||
           a.projectId.toLowerCase().includes(search.toLowerCase()) ||
           a.milestoneId.toLowerCase().includes(search.toLowerCase()) ||
           a.txId.toLowerCase().includes(search.toLowerCase()) ||
           (prj && prj.name.toLowerCase().includes(search.toLowerCase()));
  });

  const getProjectName = (projectId: string) => {
    const prj = projects.find(p => p.id === projectId);
    return prj ? prj.name : 'Unknown Project';
  };

  const handleVerifyIntegrity = async (record: AuditRecord) => {
    setCheckingId(record.id);

    // Simulate verification delay
    setTimeout(async () => {
      // If tampered, we modify the record temporarily inside the validation function
      let computedPayload = `${record.tenderId}-${record.projectId}-${record.milestoneId}-${record.timestamp}-TRUSTLEDGER-VERIFIED`;
      if (tamperedIds[record.id]) {
        // Change payload data to simulate a mismatch
        computedPayload += "-TAMPERED-AMOUNT-DISBURSED";
      }

      const computedHash = await generateSHA256(computedPayload);
      const doubleHash = await generateSHA256(computedHash);

      const isMatch = doubleHash === record.sha256Hash;
      
      // Update record state in Context
      record.verificationStatus = isMatch ? 'Verified' : 'Mismatch';
      setCheckingId(null);
    }, 1000);
  };

  const toggleTamper = (id: string) => {
    setTamperedIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Overview stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-blue-50 text-blue-900 p-2.5 rounded-lg">
            <Cpu className="w-5 h-5 text-blue-900" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Blockchain Protocol</span>
            <span className="text-lg font-black text-slate-900">Algorand Mainnet</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-blue-50 text-blue-900 p-2.5 rounded-lg">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Anchored States</span>
            <span className="text-lg font-black text-slate-900">{auditRecords.length} Blocks</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-emerald-50 text-emerald-700 p-2.5 rounded-lg">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Security Node Status</span>
            <span className="text-lg font-black text-emerald-850">Active Syncing</span>
          </div>
        </div>
      </div>

      {/* Control bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-3 max-w-md relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search block hashes by Project, TX ID, Audit ID..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
          />
        </div>
        <div className="text-xs font-bold text-slate-500">
          Immutable double SHA-256 data hashes secured.
        </div>
      </div>

      {/* Audit ledger table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-5">Audit ID</th>
                <th className="py-3 px-5">Project & Milestone</th>
                <th className="py-3 px-5">Transaction TX ID</th>
                <th className="py-3 px-5">Double SHA-256 Block Hash</th>
                <th className="py-3 px-5 text-center">Protocol</th>
                <th className="py-3 px-5">Anchor Date</th>
                <th className="py-3 px-5 text-center">Status</th>
                <th className="py-3 px-5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredAudit.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 font-medium">
                    No anchored audit records found.
                  </td>
                </tr>
              ) : (
                filteredAudit.map((a) => {
                  const isChecking = checkingId === a.id;
                  const isTampered = !!tamperedIds[a.id];

                  return (
                    <tr key={a.id} className={`hover:bg-slate-50/50 transition ${isTampered ? 'bg-red-50/15' : ''}`}>
                      <td className="py-3.5 px-5 font-bold text-slate-850">{a.id}</td>
                      <td className="py-3.5 px-5">
                        <span className="font-extrabold text-slate-900 block leading-tight">{getProjectName(a.projectId)}</span>
                        <span className="text-[10px] text-blue-900 font-bold block mt-0.5">Milestone: {a.milestoneId}</span>
                      </td>
                      <td className="py-3.5 px-5 font-mono text-[10px] text-slate-700">{a.txId}</td>
                      <td className="py-3.5 px-5 font-mono text-[9px] text-slate-500 max-w-[120px] truncate break-all" title={a.sha256Hash}>
                        {a.sha256Hash}
                      </td>
                      <td className="py-3.5 px-5 text-center">
                        <span className="bg-slate-100 text-slate-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                          {a.blockchain}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-slate-400">
                        <span className="block font-semibold text-slate-600">{a.timestamp.split(' ')[0]}</span>
                        <span className="text-[9px] block mt-0.5">{a.timestamp.split(' ').slice(1).join(' ')}</span>
                      </td>
                      <td className="py-3.5 px-5 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 ${
                          a.verificationStatus === 'Verified' ? 'bg-emerald-100 text-emerald-800' :
                          a.verificationStatus === 'Mismatch' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {a.verificationStatus === 'Verified' ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-705" />
                              Integrity Verified
                            </>
                          ) : a.verificationStatus === 'Mismatch' ? (
                            <>
                              <AlertTriangle className="w-3 h-3 text-red-655" />
                              Hash Mismatch
                            </>
                          ) : 'Anchored'}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-center">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            onClick={() => handleVerifyIntegrity(a)}
                            disabled={isChecking}
                            className="px-2.5 py-1 bg-blue-50 text-blue-900 border border-blue-150 hover:bg-blue-100 rounded font-bold text-[10px] shadow-2xs transition flex items-center gap-1 disabled:opacity-50"
                          >
                            <RefreshCw className={`w-3 h-3 ${isChecking ? 'animate-spin' : ''}`} />
                            Verify Record
                          </button>
                          
                          <button
                            onClick={() => toggleTamper(a.id)}
                            className={`px-2 py-1 rounded font-bold text-[10px] transition ${
                              isTampered 
                                ? 'bg-slate-900 text-white border border-slate-950' 
                                : 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100'
                            }`}
                            title="Simulate modifying database records directly to test audit verification alert triggers."
                          >
                            {isTampered ? 'Reset Data' : 'Tamper Data'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
