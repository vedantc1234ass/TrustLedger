import React, { useState } from 'react';
import { useDb, Anomaly, Project } from '../context/DbContext';
import { 
  AlertTriangle, ShieldCheck, Scale, Database, Clock, 
  HelpCircle, Eye, RefreshCw, ChevronRight, UserCheck, XCircle 
} from 'lucide-react';

export const Anomalies: React.FC = () => {
  const { 
    anomalies, 
    projects, 
    milestones, 
    payments, 
    approvals, 
    evidence, 
    updateAnomalyStatus, 
    resolveAnomaly, 
    currentUser 
  } = useDb();

  // Filters state
  const [sevFilter, setSevFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedAnm, setSelectedAnm] = useState<Anomaly | null>(null);

  // Resolution state
  const [resolveComment, setResolveComment] = useState('');

  // Calculations
  const criticalCount = anomalies.filter(a => a.severity === 'Critical' && a.status !== 'Resolved').length;
  const highCount = anomalies.filter(a => a.severity === 'High' && a.status !== 'Resolved').length;
  const medCount = anomalies.filter(a => a.severity === 'Medium' && a.status !== 'Resolved').length;
  const resolvedCount = anomalies.filter(a => a.status === 'Resolved').length;

  const filteredAnomalies = anomalies.filter(a => {
    const matchSev = sevFilter ? a.severity === sevFilter : true;
    const matchStatus = statusFilter ? a.status === statusFilter : true;
    return matchSev && matchStatus;
  });

  const getProjectName = (projectId: string) => {
    const prj = projects.find(p => p.id === projectId);
    return prj ? prj.name : 'Unknown Project';
  };

  // Detailed Investigation details
  const getMilestoneDetails = (projectId: string, milestoneId: string) => {
    return milestones.find(m => m.projectId === projectId && m.id === milestoneId);
  };

  const getPaymentDetails = (projectId: string, milestoneId: string) => {
    return payments.filter(p => p.projectId === projectId && p.milestoneId === milestoneId && p.status === 'Success');
  };

  const getApprovalDetails = (projectId: string, milestoneId: string) => {
    return approvals.filter(a => a.projectId === projectId && a.milestoneId === milestoneId);
  };

  const getEvidenceDetails = (projectId: string, milestoneId: string) => {
    return evidence.filter(e => e.projectId === projectId && e.milestoneId === milestoneId);
  };

  const handleUpdateStatus = (id: string, stat: Anomaly['status']) => {
    updateAnomalyStatus(id, stat);
    // Sync local selected dialog state
    if (selectedAnm && selectedAnm.id === id) {
      setSelectedAnm({ ...selectedAnm, status: stat });
    }
  };

  const handleResolve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAnm || !resolveComment.trim()) return;
    resolveAnomaly(selectedAnm.id, resolveComment);
    setResolveComment('');
    setSelectedAnm(null);
  };

  return (
    <div className="space-y-6">
      {/* 4 Severity Badges */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Critical Card */}
        <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase">Critical Cases</span>
            <p className="text-xl font-black text-red-700">{criticalCount}</p>
          </div>
          <span className="bg-red-50 text-red-655 w-9 h-9 rounded-full flex items-center justify-center font-bold">🚨</span>
        </div>

        {/* High Card */}
        <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase">High Severity</span>
            <p className="text-xl font-black text-orange-700">{highCount}</p>
          </div>
          <span className="bg-orange-50 text-orange-655 w-9 h-9 rounded-full flex items-center justify-center font-bold">⚠️</span>
        </div>

        {/* Medium Card */}
        <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase">Medium Severity</span>
            <p className="text-xl font-black text-blue-900">{medCount}</p>
          </div>
          <span className="bg-blue-50 text-blue-900 w-9 h-9 rounded-full flex items-center justify-center font-bold">ℹ️</span>
        </div>

        {/* Resolved Card */}
        <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase">Resolved Cases</span>
            <p className="text-xl font-black text-emerald-800">{resolvedCount}</p>
          </div>
          <span className="bg-emerald-50 text-emerald-700 w-9 h-9 rounded-full flex items-center justify-center font-bold">✅</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm font-extrabold text-slate-900">Incident Resolution Log</div>
        <div className="flex gap-3">
          <select
            value={sevFilter}
            onChange={(e) => setSevFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-750 focus:outline-none"
          >
            <option value="">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-750 focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="New">New</option>
            <option value="Under Review">Under Review</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Anomalies Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-5">Incident ID</th>
                <th className="py-3 px-5">Project / Milestone</th>
                <th className="py-3 px-5">Discrepancy Category</th>
                <th className="py-3 px-5 text-right">Impact Amount</th>
                <th className="py-3 px-5">Detected Timestamp</th>
                <th className="py-3 px-5 text-center">Severity</th>
                <th className="py-3 px-5 text-center">Status</th>
                <th className="py-3 px-5 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredAnomalies.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 font-medium">
                    No active anomalies detected on file.
                  </td>
                </tr>
              ) : (
                filteredAnomalies.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/50 transition">
                    <td className="py-3.5 px-5 font-bold text-red-750">{a.id}</td>
                    <td className="py-3.5 px-5">
                      <span className="font-extrabold text-slate-900 block leading-tight">{getProjectName(a.projectId)}</span>
                      <span className="text-[10px] text-blue-900 font-bold block mt-0.5">Milestone: {a.milestoneId}</span>
                    </td>
                    <td className="py-3.5 px-5 font-extrabold text-slate-800">{a.type.replace(/_/g, ' ')}</td>
                    <td className="py-3.5 px-5 text-right font-black text-slate-900">
                      ₹{a.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-5 text-slate-500">{a.detectedAt}</td>
                    <td className="py-3.5 px-5 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                        a.severity === 'Critical' ? 'bg-red-100 text-red-850' : 
                        a.severity === 'High' ? 'bg-orange-105 text-orange-850' : 'bg-blue-100 text-blue-900'
                      }`}>
                        {a.severity}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                        a.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 
                        a.status === 'Under Review' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {a.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-center">
                      <button
                        onClick={() => setSelectedAnm(a)}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded font-bold text-[10px] transition inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5 text-slate-500" />
                        Investigate
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Investigate Anomaly Modal Dialog (Audit Trace Chain) */}
      {selectedAnm && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-30 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h4 className="font-extrabold text-sm text-red-950 flex items-center gap-1.5">
                <AlertTriangle className="w-4.5 h-4.5 text-red-650" />
                Case Investigation — {selectedAnm.id}
              </h4>
              <button onClick={() => setSelectedAnm(null)} className="text-slate-400 hover:text-slate-650">
                ×
              </button>
            </div>
            
            <div className="p-6 space-y-6 overflow-y-auto flex-1 text-xs">
              
              {/* Overview Details */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Project location</span>
                  <p className="font-extrabold text-slate-800">{getProjectName(selectedAnm.projectId)}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Milestone code</span>
                  <p className="font-extrabold text-slate-800">{selectedAnm.milestoneId}</p>
                </div>
              </div>

              {/* Detail description */}
              <div className="bg-red-50/20 border border-red-200 p-4 rounded-xl space-y-2 text-red-950">
                <span className="text-[10px] font-black uppercase block tracking-wider">Detection Details</span>
                <p className="leading-relaxed font-semibold">{selectedAnm.details}</p>
              </div>

              {/* Supporting Transaction Chain (Tender -> MB -> Approvals -> Payments) */}
              <div className="space-y-3.5">
                <h5 className="font-extrabold text-slate-850 uppercase tracking-wider">Reconciled Core System Records</h5>
                
                {/* 1. e-MB measurement */}
                <div className="border border-slate-200 p-3 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold block uppercase">e-MB Quantities log</span>
                    <p className="font-extrabold text-slate-800">
                      {getMilestoneDetails(selectedAnm.projectId, selectedAnm.milestoneId)?.eMbQuantity || 'No e-MB measurements found!'}
                    </p>
                  </div>
                  <span className="text-[9px] bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded">e-MB Record</span>
                </div>

                {/* 2. Photo evidence */}
                <div className="border border-slate-200 p-3 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold block uppercase">Evidence attachment hash</span>
                    <p className="font-mono text-[10px] text-slate-700 leading-none break-all mt-0.5">
                      {getEvidenceDetails(selectedAnm.projectId, selectedAnm.milestoneId)[0]?.hash || 'No physical evidence found!'}
                    </p>
                  </div>
                  <span className="text-[9px] bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded">Inspection</span>
                </div>

                {/* 3. Approvals */}
                <div className="border border-slate-200 p-3 rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] text-slate-400 font-bold uppercase block">Signatures logged</span>
                    <span className="text-[9px] bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded">Workflow Logs</span>
                  </div>
                  <div className="space-y-1">
                    {getApprovalDetails(selectedAnm.projectId, selectedAnm.milestoneId).map((app, idx) => (
                      <div key={idx} className="flex justify-between text-[11px] text-slate-600 font-medium">
                        <span>● {app.role}: {app.user}</span>
                        <span className="text-[10px] text-slate-400">{app.timestamp}</span>
                      </div>
                    ))}
                    {getApprovalDetails(selectedAnm.projectId, selectedAnm.milestoneId).length === 0 && (
                      <p className="text-red-600 italic">No formal system approvals recorded.</p>
                    )}
                  </div>
                </div>

                {/* 4. Bank Payments */}
                <div className="border border-slate-200 p-3 rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] text-slate-400 font-bold uppercase block">Central PFMS Transactions</span>
                    <span className="text-[9px] bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded">Nodal Banking</span>
                  </div>
                  <div className="space-y-1.5">
                    {getPaymentDetails(selectedAnm.projectId, selectedAnm.milestoneId).map((pay, idx) => (
                      <div key={idx} className="bg-slate-50 p-2.5 rounded border border-slate-200 flex justify-between font-medium">
                        <div>
                          <div>UTR: <strong className="text-blue-900 font-mono">{pay.uTr}</strong></div>
                          <span className="text-[10px] text-slate-400">Date: {pay.paymentDate}</span>
                        </div>
                        <span className="font-black text-slate-900">₹{pay.approvedAmount.toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                    {getPaymentDetails(selectedAnm.projectId, selectedAnm.milestoneId).length === 0 && (
                      <p className="text-red-650 italic">No cleared bank transactions found.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Incident Resolution Comment Workbench */}
              {selectedAnm.status !== 'Resolved' ? (
                <div className="border-t border-slate-200 pt-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <h5 className="font-extrabold text-slate-850 uppercase tracking-wider">Workbench Operations</h5>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleUpdateStatus(selectedAnm.id, 'Under Review')}
                        className="px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded font-bold text-[10px] hover:bg-amber-100 transition"
                      >
                        Mark Under Review
                      </button>
                    </div>
                  </div>
                  
                  <form onSubmit={handleResolve} className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">Auditor Resolution Notes <span className="text-red-500">*</span></label>
                      <textarea
                        value={resolveComment}
                        onChange={(e) => setResolveComment(e.target.value)}
                        placeholder="Log full justification or refund recovery details to close this case..."
                        rows={3}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                        required
                      ></textarea>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={currentUser?.role !== 'Auditor' && currentUser?.role !== 'Department Admin'}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-lg text-xs shadow-sm transition disabled:opacity-40"
                      >
                        Resolve Case Incident
                      </button>
                    </div>
                  </form>
                </div>
              ) : null}
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedAnm(null)}
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-lg shadow-sm transition"
              >
                Close Incident Investigation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
