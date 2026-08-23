import React, { useState } from 'react';
import { useDb, Milestone, Project } from '../context/DbContext';
import { 
  CreditCard, ShieldCheck, ArrowRightLeft, Clock, AlertTriangle, 
  HelpCircle, CheckCircle, RefreshCw, XCircle, ShieldAlert 
} from 'lucide-react';

export const Payments: React.FC = () => {
  const { 
    projects, 
    milestones, 
    initiatePayment, 
    confirmReceipt, 
    raisePaymentIssue, 
    payments, 
    currentUser 
  } = useDb();

  // Dialog / Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(1); // 1 = Connecting, 2 = Authorizing, 3 = Completed
  const [payoutUtr, setPayoutUtr] = useState('');
  const [selectedMForPay, setSelectedMForPay] = useState<Milestone | null>(null);

  // Dispute form state
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [disputeM, setDisputeM] = useState<Milestone | null>(null);
  const [disputeReason, setDisputeReason] = useState('');

  // Get project name
  const getProjectName = (projectId: string) => {
    const prj = projects.find(p => p.id === projectId);
    return prj ? prj.name : 'Unknown Project';
  };

  // Filter milestones eligible for payment (approved by both engineer and finance, and unpaid)
  const eligibleMilestones = milestones.filter(m => 
    m.engineerStatus === 'Approved' && 
    m.financeStatus === 'Approved' && 
    m.paymentStatus === 'Pending'
  );

  // Filter completed/processing payments
  const paymentHistory = payments.slice().sort((a, b) => b.paymentDate.localeCompare(a.paymentDate));

  // Filter contractor specific payments to confirm receipt
  const contractorUnconfirmedMilestones = milestones.filter(m => 
    m.paymentStatus === 'Success' && 
    m.contractorReceipt === 'Pending'
  );

  // Payout triggers
  const handleInitiatePayment = (m: Milestone) => {
    setSelectedMForPay(m);
    setIsProcessing(true);
    setProcessStep(1);

    // Run simulated steps
    setTimeout(() => {
      setProcessStep(2); // Authorizing
      
      setTimeout(async () => {
        const utr = await initiatePayment(m.projectId, m.id);
        setPayoutUtr(utr);
        setProcessStep(3); // Complete
      }, 1500);
    }, 1200);
  };

  const handleCloseProcessModal = () => {
    setIsProcessing(false);
    setSelectedMForPay(null);
    setPayoutUtr('');
  };

  const handleOpenDispute = (m: Milestone) => {
    setDisputeM(m);
    setDisputeReason('');
    setShowDisputeModal(true);
  };

  const handleSaveDispute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!disputeM || !disputeReason) return;
    raisePaymentIssue(disputeM.projectId, disputeM.id, disputeReason);
    setShowDisputeModal(false);
  };

  return (
    <div className="space-y-6">
      {/* 1. ELIGIBLE PAYOUTS WORKBENCH (Visible to Finance Officer / Admin) */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
        <h3 className="font-extrabold text-sm text-blue-950 flex items-center gap-1.5 border-b border-slate-100 pb-3">
          <CreditCard className="w-4.5 h-4.5 text-blue-900" />
          PFMS Nodal Payment Workbench — Approved Milestone Release
        </h3>

        {eligibleMilestones.length === 0 ? (
          <div className="text-center py-6 text-xs text-slate-400 font-medium">
            No milestones currently waiting for payout clearance.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                  <th className="py-2.5 px-4">Milestone</th>
                  <th className="py-2.5 px-4">Project Context</th>
                  <th className="py-2.5 px-4 text-right">Value Amount</th>
                  <th className="py-2.5 px-4">Approved Signatures</th>
                  <th className="py-2.5 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {eligibleMilestones.map((m) => (
                  <tr key={`${m.projectId}-${m.id}`} className="hover:bg-slate-50/50 transition">
                    <td className="py-3 px-4 font-bold text-slate-800">{m.name}</td>
                    <td className="py-3 px-4 text-slate-500">{getProjectName(m.projectId)}</td>
                    <td className="py-3 px-4 text-right font-black text-slate-900">₹{m.value.toLocaleString('en-IN')}</td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col gap-0.5 text-[10px]">
                        <span className="text-emerald-700">● Site Engineer: Rajesh Patil</span>
                        <span className="text-emerald-700">● Finance Officer: Priya Sharma</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => handleInitiatePayment(m)}
                        disabled={(currentUser?.role !== 'Finance Officer' && currentUser?.role !== 'Department Admin')}
                        className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-1.5 px-3 rounded text-[10px] shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Initiate Payment
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 2. CONTRACTOR RECEIPT PANEL (Visible to Contractor / Admin) */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
        <h3 className="font-extrabold text-sm text-blue-950 flex items-center gap-1.5 border-b border-slate-100 pb-3">
          <ShieldCheck className="w-4.5 h-4.5 text-blue-900" />
          Contractor Payout Receipt Confirmation
        </h3>

        {contractorUnconfirmedMilestones.length === 0 ? (
          <div className="text-center py-6 text-xs text-slate-400 font-medium">
            No unconfirmed bank payouts pending contractor receipt validation.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {contractorUnconfirmedMilestones.map((m) => (
              <div key={`${m.projectId}-${m.id}`} className="border border-blue-200 bg-blue-50/10 p-4 rounded-xl space-y-3 text-xs flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span className="text-[10px] bg-blue-100 text-blue-900 px-1.5 py-0.5 rounded">{m.id}</span>
                    <span className="text-slate-900">₹{m.value.toLocaleString('en-IN')}</span>
                  </div>
                  <h4 className="font-extrabold text-slate-900">{m.name}</h4>
                  <p className="text-[10px] text-slate-500">{getProjectName(m.projectId)}</p>
                  
                  {/* UTR details */}
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded text-[10px] font-mono leading-relaxed space-y-0.5">
                    <span className="font-sans font-bold text-slate-500 uppercase block">Bank Transaction Token</span>
                    <div>UTR: <strong className="text-slate-800">{m.uTr}</strong></div>
                    <div>Status: <span className="text-emerald-700 font-bold uppercase">Success</span></div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-2 text-[10px] font-bold">
                  <button
                    onClick={() => handleOpenDispute(m)}
                    disabled={(currentUser?.role !== 'Contractor' && currentUser?.role !== 'Department Admin')}
                    className="px-3 py-1.5 border border-red-200 text-red-650 hover:bg-red-50 rounded-lg transition disabled:opacity-40"
                  >
                    Report Issue
                  </button>
                  <button
                    onClick={() => confirmReceipt(m.projectId, m.id)}
                    disabled={(currentUser?.role !== 'Contractor' && currentUser?.role !== 'Department Admin')}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-750 text-white rounded-lg shadow-sm transition disabled:opacity-40"
                  >
                    Confirm Receipt
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. TRANSACTION LEDGER LOGS */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
        <h3 className="font-extrabold text-sm text-blue-950 flex items-center gap-1.5">
          <ArrowRightLeft className="w-4.5 h-4.5 text-blue-900" />
          Nodal Bank Payout Ledger (PFMS Core Sandbox)
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                <th className="py-2 px-4">Transaction UTR</th>
                <th className="py-2 px-4">Milestone</th>
                <th className="py-2 px-4">Contractor Payee</th>
                <th className="py-2 px-4 text-right">Disbursed Value</th>
                <th className="py-2 px-4">Transfer Date</th>
                <th className="py-2 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {paymentHistory.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-400">
                    No transactions executed yet.
                  </td>
                </tr>
              ) : (
                paymentHistory.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition">
                    <td className="py-2.5 px-4 font-mono font-bold text-blue-900">{p.uTr}</td>
                    <td className="py-2.5 px-4 text-slate-800">{p.milestoneId}</td>
                    <td className="py-2.5 px-4 text-slate-700">{p.payee}</td>
                    <td className="py-2.5 px-4 text-right font-black text-slate-900">₹{p.approvedAmount.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 px-4 text-slate-500">{p.paymentDate}</td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="bg-emerald-100 text-emerald-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase">
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* PFMS Connecting Loader Overlay */}
      {isProcessing && selectedMForPay && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-40 p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-8 max-w-sm w-full text-center space-y-6 animate-scaleUp">
            {processStep === 1 && (
              <>
                <div className="flex justify-center">
                  <RefreshCw className="w-12 h-12 text-blue-600 animate-spin" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900">Connecting to PFMS...</h4>
                  <p className="text-xs text-slate-400 leading-normal">
                    Establishing secure handshake with Government Central Nodal Accounts.
                  </p>
                </div>
                <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2 py-0.5 rounded">
                  Status: Secure Handshake
                </span>
              </>
            )}

            {processStep === 2 && (
              <>
                <div className="flex justify-center">
                  <RefreshCw className="w-12 h-12 text-blue-900 animate-spin" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900">Authorizing Funds...</h4>
                  <p className="text-xs text-slate-400 leading-normal">
                    Validating e-MB measurements and auditing Dual Engineer-Finance approval keys.
                  </p>
                </div>
                <span className="text-[10px] bg-blue-50 text-blue-900 border border-blue-100 font-bold px-2 py-0.5 rounded">
                  Status: Signature Verification
                </span>
              </>
            )}

            {processStep === 3 && (
              <>
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center border-4 border-emerald-100">
                    <CheckCircle className="w-9 h-9" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-base">Payment Successful</h4>
                  <p className="text-xs text-slate-400 leading-normal">
                    Disbursement processed. The unique transaction UTR code has been securely output.
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-xs font-mono break-all text-slate-700 select-all">
                  UTR: <strong>{payoutUtr}</strong>
                </div>
                <button
                  onClick={handleCloseProcessModal}
                  className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-2 rounded-lg text-xs transition"
                >
                  Return to Nodal Dashboard
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Contractor Dispute Incident Modal */}
      {showDisputeModal && disputeM && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-30 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h4 className="font-extrabold text-sm text-red-950 flex items-center gap-1.5">
                <ShieldAlert className="w-4.5 h-4.5 text-red-650" />
                Report Payout Incident / Discrepancy Case
              </h4>
              <button onClick={() => setShowDisputeModal(false)} className="text-slate-400 hover:text-slate-650">
                ×
              </button>
            </div>
            
            <form onSubmit={handleSaveDispute} className="p-5 space-y-4">
              <div className="space-y-1.5 text-xs text-slate-700">
                <p className="text-[10px] text-slate-450 font-bold uppercase">Milestone context</p>
                <p className="font-extrabold text-slate-800">{disputeM.name}</p>
                <p className="text-[10px] text-slate-450 mt-1 uppercase font-bold">UTR ID: {disputeM.uTr}</p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-750 block">Reason for Payment Issue <span className="text-red-500">*</span></label>
                <textarea
                  value={disputeReason}
                  onChange={(e) => setDisputeReason(e.target.value)}
                  placeholder="Details of the discrepancy (e.g., Nodal account not credited, incorrect amount received, bank technical decline...)"
                  rows={4}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  required
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDisputeModal(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 text-white text-xs font-bold rounded-lg hover:bg-red-700 shadow-sm transition"
                >
                  File Incident Dispute
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
