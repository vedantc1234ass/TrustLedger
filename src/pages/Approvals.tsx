import React, { useState } from 'react';
import { useDb, Milestone } from '../context/DbContext';
import { FileCheck, ShieldCheck, UserCheck, Clock, XCircle, AlertCircle } from 'lucide-react';

export const Approvals: React.FC = () => {
  const { 
    projects, 
    milestones, 
    approvals, 
    approveMilestoneSite, 
    approveMilestoneFinance, 
    currentUser 
  } = useDb();

  const [comment, setComment] = useState('');
  const [selectedMId, setSelectedMId] = useState<string | null>(null);

  // Get project name
  const getProjectName = (projectId: string) => {
    const prj = projects.find(p => p.id === projectId);
    return prj ? prj.name : 'Unknown Project';
  };

  // Find milestones that are pending approvals (not fully approved, or recently approved in this session)
  const pendingMilestones = milestones.filter(m => 
    m.paymentStatus === 'Pending' && 
    (m.engineerStatus !== 'Approved' || m.financeStatus !== 'Approved')
  );

  const activeMilestone = milestones.find(m => `${m.projectId}-${m.id}` === selectedMId);

  // Approvals timeline for active milestone
  const getApprovalsTimeline = (projectId: string, milestoneId: string) => {
    return approvals.filter(a => a.projectId === projectId && a.milestoneId === milestoneId);
  };

  // Submit sign-off handlers
  const handleSiteEngineerApprove = () => {
    if (!activeMilestone || !comment.trim()) {
      alert("Please select a milestone and enter an engineering review comment.");
      return;
    }
    approveMilestoneSite(activeMilestone.projectId, activeMilestone.id, comment);
    setComment('');
  };

  const handleFinanceOfficerApprove = () => {
    if (!activeMilestone || !comment.trim()) {
      alert("Please select a milestone and enter a financial review comment.");
      return;
    }
    approveMilestoneFinance(activeMilestone.projectId, activeMilestone.id, comment);
    setComment('');
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Left panel: Milestones awaiting review */}
      <div className="lg:col-span-1 bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
        <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
          <h3 className="font-extrabold text-sm text-blue-950 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-blue-900" />
            Review Queue
          </h3>
          <span className="bg-orange-100 text-orange-850 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
            {pendingMilestones.length} Pending
          </span>
        </div>

        <div className="space-y-2.5 overflow-y-auto max-h-[70vh] pr-1">
          {pendingMilestones.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400 font-medium">
              Queue clear. All milestones approved!
            </div>
          ) : (
            pendingMilestones.map((m) => {
              const uniqueKey = `${m.projectId}-${m.id}`;
              const isSelected = selectedMId === uniqueKey;

              // Calculate current stage status
              let stageText = "Stage 1: Site Verification";
              if (m.engineerStatus === 'Approved') {
                stageText = "Stage 2: Finance Clearance";
              }

              return (
                <button
                  key={uniqueKey}
                  onClick={() => setSelectedMId(uniqueKey)}
                  className={`w-full text-left p-3.5 border rounded-lg transition-all flex flex-col gap-1.5 ${
                    isSelected 
                      ? 'border-blue-500 bg-blue-50/20 shadow-sm' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <span className="text-[9px] bg-slate-100 text-slate-500 font-extrabold px-1.5 py-0.5 rounded">
                      {m.id}
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      ₹{m.value.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-xs font-extrabold text-slate-800 line-clamp-1">{m.name}</p>
                  <p className="text-[10px] text-slate-400 font-semibold leading-tight truncate">
                    {getProjectName(m.projectId)}
                  </p>
                  <span className={`text-[9px] font-bold mt-1 inline-block ${
                    m.engineerStatus === 'Approved' ? 'text-blue-600' : 'text-orange-600'
                  }`}>
                    ● {stageText}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Right panel: Active review workbench */}
      <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-6">
        {activeMilestone ? (
          <>
            {/* Context header */}
            <div className="border-b border-slate-200 pb-4">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Review Workbench</span>
              <h3 className="text-base font-extrabold text-slate-900">{activeMilestone.name}</h3>
              <p className="text-xs text-slate-500 leading-snug font-medium mt-1">
                Project: {getProjectName(activeMilestone.projectId)} • Code: {activeMilestone.id} • Value: ₹{activeMilestone.value.toLocaleString('en-IN')}
              </p>
            </div>

            {/* Scope info */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 space-y-3.5 text-xs text-slate-700">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-450 font-bold uppercase tracking-wider block">Scope of work requirements</span>
                <p className="leading-relaxed font-medium">{activeMilestone.requiredWork}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-3">
                <div>
                  <span className="text-[10px] text-slate-450 font-bold uppercase block">e-MB logged value</span>
                  <p className="font-extrabold text-slate-900 mt-0.5">{activeMilestone.eMbQuantity || 'Measurement pending'}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-450 font-bold uppercase block">Evidence status</span>
                  <p className="font-extrabold text-slate-900 mt-0.5">{activeMilestone.evidenceStatus === 'Submitted' ? '✅ Photo Encrypted' : '❌ Pending attachment'}</p>
                </div>
              </div>
            </div>

            {/* Dual Approval Timeline */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Dual Signature Workflow Timeline</h4>
              
              <div className="space-y-3.5 relative pl-4 border-l border-slate-200">
                {/* Site Engineer node */}
                <div className="relative">
                  <div className={`absolute -left-6.5 top-0 w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm ${
                    activeMilestone.engineerStatus === 'Approved' ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}>
                    {activeMilestone.engineerStatus === 'Approved' ? (
                      <ShieldCheck className="w-3 h-3 text-white" />
                    ) : (
                      <Clock className="w-3 h-3 text-slate-500" />
                    )}
                  </div>
                  <div className="pl-3 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-extrabold text-slate-850">Stage 1: Site Engineer Physical Verification</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        activeMilestone.engineerStatus === 'Approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {activeMilestone.engineerStatus === 'Approved' ? 'Approved Sign-off' : 'Awaiting Review'}
                      </span>
                    </div>
                    {/* Render engineer approval details if verified */}
                    {activeMilestone.engineerStatus === 'Approved' ? (
                      <div className="p-3 bg-slate-50 border border-slate-150 rounded-lg text-xs mt-1 text-slate-650 space-y-1">
                        <p className="font-semibold text-slate-800">Uploader Signer: {activeMilestone.engineerName || 'Rajesh Patil'}</p>
                        <p className="italic">"{getApprovalsTimeline(activeMilestone.projectId, activeMilestone.id).find(a => a.role === 'Site Engineer')?.comment || 'Work inspect verified.'}"</p>
                        <span className="text-[10px] text-slate-400 block mt-1">Cleared Date: {activeMilestone.dateApprovedEngineer}</span>
                      </div>
                    ) : (
                      <p className="text-[10px] text-slate-400 pl-1">Requires Site Engineer credentials to inspect e-MB and log sign-off.</p>
                    )}
                  </div>
                </div>

                {/* Finance Officer node */}
                <div className="relative">
                  <div className={`absolute -left-6.5 top-0 w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm ${
                    activeMilestone.financeStatus === 'Approved' ? 'bg-emerald-600' : 'bg-slate-350'
                  }`}>
                    {activeMilestone.financeStatus === 'Approved' ? (
                      <ShieldCheck className="w-3 h-3 text-white" />
                    ) : (
                      <Clock className="w-3 h-3 text-slate-500" />
                    )}
                  </div>
                  <div className="pl-3 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-extrabold text-slate-850">Stage 2: Finance Officer Audit Release</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        activeMilestone.financeStatus === 'Approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {activeMilestone.financeStatus === 'Approved' ? 'Approved Sign-off' : 'Awaiting Review'}
                      </span>
                    </div>
                    {/* Render finance approval details if verified */}
                    {activeMilestone.financeStatus === 'Approved' ? (
                      <div className="p-3 bg-slate-50 border border-slate-150 rounded-lg text-xs mt-1 text-slate-650 space-y-1">
                        <p className="font-semibold text-slate-800">Clearance Officer: {activeMilestone.financeName || 'Priya Sharma'}</p>
                        <p className="italic">"{getApprovalsTimeline(activeMilestone.projectId, activeMilestone.id).find(a => a.role === 'Finance Officer')?.comment || 'Financial clearance approved.'}"</p>
                        <span className="text-[10px] text-slate-400 block mt-1">Cleared Date: {activeMilestone.dateApprovedFinance}</span>
                      </div>
                    ) : (
                      <p className="text-[10px] text-slate-400 pl-1">Requires active Site Engineer sign-off completion before financial auditing is unlocked.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Input Workbench controls */}
            <div className="border-t border-slate-200 pt-5 space-y-3.5">
              <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Submit Review Sign-off</h4>
              
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Enter formal auditing comments or verification notes..."
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              ></textarea>

              <div className="flex justify-end gap-3">
                {/* SITE ENGINEER ACTION BUTTONS */}
                {activeMilestone.engineerStatus !== 'Approved' && (
                  <button
                    onClick={handleSiteEngineerApprove}
                    disabled={currentUser?.role !== 'Site Engineer' && currentUser?.role !== 'Department Admin'}
                    className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg text-xs shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
                  >
                    <UserCheck className="w-4 h-4" />
                    Sign off (Site Engineer)
                  </button>
                )}

                {/* FINANCE OFFICER ACTION BUTTONS (Unlocked only if Engineer approved) */}
                {activeMilestone.engineerStatus === 'Approved' && activeMilestone.financeStatus !== 'Approved' && (
                  <button
                    onClick={handleFinanceOfficerApprove}
                    disabled={(currentUser?.role !== 'Finance Officer' && currentUser?.role !== 'Department Admin')}
                    className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg text-xs shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
                  >
                    <UserCheck className="w-4 h-4" />
                    Sign off (Finance Officer)
                  </button>
                )}
                
                {/* Warning message if disabled */}
                {currentUser?.role !== 'Site Engineer' && currentUser?.role !== 'Finance Officer' && currentUser?.role !== 'Department Admin' && (
                  <div className="text-[10px] text-red-650 flex items-center gap-1.5 font-bold uppercase">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    Switch User Role to Sign off this Milestone
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center py-16 text-slate-400 gap-2">
            <FileCheck className="w-12 h-12 text-slate-300" />
            <p className="text-xs font-semibold">Select a milestone from the queue to start verification auditing.</p>
          </div>
        )}
      </div>
    </div>
  );
};
