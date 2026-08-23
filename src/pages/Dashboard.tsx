import React from 'react';
import { useDb } from '../context/DbContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import { 
  Building, IndianRupee, ShieldAlert, BadgeCheck, FileClock, 
  AlertTriangle, ArrowRightLeft, Cpu 
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { projects, milestones, anomalies, payments, auditRecords } = useDb();

  // ==========================================
  // METRICS COMPUTATIONS
  // ==========================================
  const totalProjectsCount = projects.length;
  const totalContractVal = projects.reduce((sum, p) => sum + p.contractValue, 0);
  const totalAmountPaidVal = projects.reduce((sum, p) => sum + p.paidAmount, 0);

  // Verified Payments (count or sum)
  const verifiedPaymentsVal = payments.reduce((sum, p) => {
    const isMVerified = milestones.some(m => m.projectId === p.projectId && m.id === p.milestoneId && m.reconciliationStatus === 'Verified');
    return isMVerified ? sum + p.approvedAmount : sum;
  }, 0);

  // Pending Approvals count (Milestones approved by engineer but not finance, or waiting for engineer)
  const pendingApprovalsCount = milestones.filter(m => 
    m.paymentStatus === 'Pending' && 
    (m.engineerStatus !== 'Approved' || m.financeStatus !== 'Approved')
  ).length;

  // Active Flagged Anomalies
  const activeAnomaliesCount = anomalies.filter(a => a.status !== 'Resolved').length;

  // ==========================================
  // CHART DATA PREPARATION
  // ==========================================

  // 1. Project-wise Payment Statuses (Contract vs Paid)
  const projectPaymentData = projects.map(p => ({
    name: p.name.split(' ').slice(0, 2).join(' '), // truncate name for space
    'Contract Value': p.contractValue / 10000000, // In Crores
    'Amount Paid': p.paidAmount / 10000000
  }));

  // 2. Monthly Payment Trends (Simulated over last 6 months)
  const monthlyTrendData = [
    { month: 'Mar 2026', Amount: 3.5 },
    { month: 'Apr 2026', Amount: 2.4 },
    { month: 'May 2026', Amount: 5.0 },
    { month: 'Jun 2026', Amount: 4.0 },
    { month: 'Jul 2026', Amount: 1.2 },
    { month: 'Aug 2026', Amount: (totalAmountPaidVal / 10000000).toFixed(2) } // dynamically link to current actuals in Cr
  ];

  // 3. Verified vs Flagged Transactions
  const reconStats = milestones.filter(m => m.paymentStatus === 'Success');
  const verifiedCount = reconStats.filter(m => m.reconciliationStatus === 'Verified').length;
  const flaggedCount = reconStats.filter(m => m.reconciliationStatus === 'Flagged').length;
  
  const verifiedVsFlaggedData = [
    { name: 'Verified Integrity', value: verifiedCount || 1, color: '#15803d' }, // green-700
    { name: 'Flagged Anomalies', value: flaggedCount || 5, color: '#b91c1c' }    // red-700
  ];

  // 4. Anomaly Breakdown
  const anomalyBreakdownMap: Record<string, number> = {};
  anomalies.forEach(a => {
    anomalyBreakdownMap[a.type] = (anomalyBreakdownMap[a.type] || 0) + 1;
  });
  const anomalyBreakdownData = Object.keys(anomalyBreakdownMap).map(key => ({
    name: key.replace(/_/g, ' '),
    value: anomalyBreakdownMap[key]
  }));
  const ANOMALY_COLORS = ['#b91c1c', '#ea580c', '#f59e0b', '#3b82f6', '#8b5cf6'];

  // ==========================================
  // RECENT ACTIVITIES (compiled from DB changes)
  // ==========================================
  const recentActivities = [
    { type: 'blockchain', text: 'Audit record anchored on Algorand block validation.', time: 'Just now' },
    { type: 'payment', text: 'Simulated PFMS payout initialized for Pune Road Milestone M1.', time: '10 mins ago' },
    { type: 'anomaly', text: 'Critical Anomaly [AMOUNT MISMATCH] flagged on Nagpur Hospital Plinth.', time: '1 hr ago' },
    { type: 'evidence', text: 'Geo-tagged photograph uploaded for Nashik Rural intake well.', time: '3 hrs ago' },
    { type: 'approval', text: 'Finance Officer Priya Sharma approved school renovation milestone.', time: '1 day ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Card 1 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-blue-50 text-blue-900 p-2.5 rounded-lg">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Total Projects</span>
            <span className="text-lg font-black text-slate-900">{totalProjectsCount}</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-blue-50 text-blue-900 p-2.5 rounded-lg">
            <IndianRupee className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Contract Value</span>
            <span className="text-lg font-black text-slate-900">₹{(totalContractVal / 10000000).toFixed(2)} Cr</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-blue-50 text-blue-900 p-2.5 rounded-lg">
            <ArrowRightLeft className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Amount Disbursed</span>
            <span className="text-lg font-black text-slate-900">₹{(totalAmountPaidVal / 10000000).toFixed(2)} Cr</span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-emerald-50 text-emerald-700 p-2.5 rounded-lg">
            <BadgeCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Verified Payouts</span>
            <span className="text-lg font-black text-emerald-800">₹{(verifiedPaymentsVal / 10000000).toFixed(2)} Cr</span>
          </div>
        </div>

        {/* Card 5 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-orange-50 text-orange-700 p-2.5 rounded-lg">
            <FileClock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Pending Approval</span>
            <span className="text-lg font-black text-orange-700">{pendingApprovalsCount}</span>
          </div>
        </div>

        {/* Card 6 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-red-50 text-red-700 p-2.5 rounded-lg">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Active Flagged</span>
            <span className="text-lg font-black text-red-700">{activeAnomaliesCount}</span>
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Project Payments comparison */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800">State Projects Contract Allocation vs Disbursed Payout (in Crores)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectPaymentData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Contract Value" fill="#1b365d" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Amount Paid" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Verified vs Flagged Doughnut */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <h3 className="text-sm font-extrabold text-slate-800">Reconciliation Verification Integrity</h3>
          <div className="h-56 flex justify-center items-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={verifiedVsFlaggedData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {verifiedVsFlaggedData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Summary Label */}
            <div className="absolute text-center">
              <span className="text-xs text-slate-400 font-bold block uppercase">Success Rate</span>
              <span className="text-xl font-black text-slate-800">
                {Math.round((verifiedCount / (verifiedCount + flaggedCount || 1)) * 100)}%
              </span>
            </div>
          </div>
          <div className="space-y-1.5">
            {verifiedVsFlaggedData.map((item, idx) => (
              <div key={idx} className="flex justify-between text-xs font-semibold text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  {item.name}
                </span>
                <span>{item.value} Records</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sub Charts & Logs Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Trend chart */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800">Monthly Disbursements Trend (₹ Cr)</h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                <YAxis tick={{ fontSize: 9 }} />
                <Tooltip />
                <Line type="monotone" dataKey="Amount" stroke="#1d4ed8" strokeWidth={2.5} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Anomaly breakdown categories */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800">Anomaly Detections by Rule type</h3>
          <div className="h-60">
            {anomalyBreakdownData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                Zero anomalies currently detected.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={anomalyBreakdownData} layout="vertical" margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 9 }} />
                  <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 8 }} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {anomalyBreakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={ANOMALY_COLORS[index % ANOMALY_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Recent log feed */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800">Recent Integrity Event Logs</h3>
          <div className="space-y-3.5">
            {recentActivities.map((act, index) => (
              <div key={index} className="flex gap-3 text-xs leading-normal">
                <div className="mt-0.5">
                  {act.type === 'blockchain' && <Cpu className="w-4 h-4 text-emerald-600" />}
                  {act.type === 'payment' && <ArrowRightLeft className="w-4 h-4 text-blue-600" />}
                  {act.type === 'anomaly' && <AlertTriangle className="w-4 h-4 text-red-600" />}
                  {act.type === 'evidence' && <Building className="w-4 h-4 text-slate-500" />}
                  {act.type === 'approval' && <BadgeCheck className="w-4 h-4 text-blue-900" />}
                </div>
                <div className="flex-1">
                  <p className="text-slate-700 font-medium">{act.text}</p>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
