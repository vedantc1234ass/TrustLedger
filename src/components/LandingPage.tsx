import React from 'react';
import { ShieldCheck, ArrowRight, Layers, FileSignature, CheckCircle, Scale, Database, Search, Camera, CreditCard, Link } from 'lucide-react';

interface LandingPageProps {
  onStartDemo: () => void;
  onGoToPublic: () => void;
  onGoToLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartDemo, onGoToPublic, onGoToLogin }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Header / Branding */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-blue-900 text-white p-2 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            </svg>
          </div>
          <div>
            <h1 className="font-extrabold text-xl text-blue-950 tracking-wide">TRUSTLEDGER</h1>
            <span className="text-[11px] text-slate-500 font-semibold tracking-wider block">Construction Payment Integrity & Audit Platform</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={onGoToPublic}
            className="text-sm font-semibold text-slate-600 hover:text-blue-900 transition"
          >
            Public Transparency
          </button>
          <button 
            onClick={onGoToLogin}
            className="bg-blue-950 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-900 shadow-md transition"
          >
            Sign In Portal
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200 py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-blue-50 text-blue-800 border border-blue-100 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            SIH 2026 Prototype Demonstration
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Independent Verification & Auditing Layer for <br />
            <span className="text-blue-900">Government Construction Payments</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Linking physical work evidence with transparent financial disbursement records. TrustLedger protects public funds by verifying completed milestones before transaction release.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button 
              onClick={onStartDemo}
              className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2 group"
            >
              Explore Full Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onGoToPublic}
              className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold py-3.5 px-8 rounded-xl shadow transition-all flex items-center gap-2"
            >
              <Search className="w-4 h-4 text-slate-500" />
              View Public Dashboard
            </button>
          </div>

          <p className="text-xs text-slate-400 max-w-lg mx-auto pt-6">
            <strong>Disclaimer:</strong> Prototype developed for Smart India Hackathon 2026 demonstration. Not an official Government of India system. All banking and chain transactions are simulated.
          </p>
        </div>
      </section>

      {/* The Problem vs Our Solution */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="w-12 h-12 bg-red-50 text-red-700 flex items-center justify-center rounded-xl font-bold">
            ⚠️
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">The Problem: Siloed Systems</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Modern governance features isolated digital systems: e-Procurement handles contracting, e-MB logs engineering, PFMS coordinates banking, and bank ledgers record receipt. 
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            Because evidence remains fragmented, audits are retrospective and lag behind payment releases. This makes it difficult to detect double payments, excess billing, or approvals signed off without supporting physical proof.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-700 flex items-center justify-center rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">Our Solution: The TrustLedger Layer</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            TrustLedger acts as an independent reconciliation and audit-integrity shield. It connects evidence from all stages of project execution without replacing your current infrastructure.
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            By analyzing contracts, physical measurements, geo-tagged photos, dual sign-offs, and contractor receipt confirmations in real-time, the system automatically flags anomalies before funds leave the government accounts.
          </p>
        </div>
      </section>

      {/* Flow Diagram - Architecture Visual */}
      <section className="bg-white border-y border-slate-200 py-16 px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900">End-to-End Payment Integrity Pipeline</h3>
            <p className="text-sm text-slate-500 max-w-xl mx-auto">
              How TrustLedger establishes immutable compliance across procurement, execution, and payout stages.
            </p>
          </div>

          {/* Workflow Graphic */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 text-center items-stretch justify-center">
            {/* Step 1 */}
            <div className="flex flex-col items-center bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400">Step 1</span>
              <div className="my-3 text-blue-900 bg-blue-50 p-2.5 rounded-full"><Layers className="w-5 h-5" /></div>
              <h4 className="text-xs font-bold text-slate-800">e-Procurement</h4>
              <p className="text-[10px] text-slate-400 mt-1">Contract and milestone allocation values defined.</p>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400">Step 2</span>
              <div className="my-3 text-blue-900 bg-blue-50 p-2.5 rounded-full"><Camera className="w-5 h-5" /></div>
              <h4 className="text-xs font-bold text-slate-800">Geo Evidence</h4>
              <p className="text-[10px] text-slate-400 mt-1">Engineer uploads photo & Plinth e-MB record.</p>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col items-center bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400">Step 3</span>
              <div className="my-3 text-blue-900 bg-blue-50 p-2.5 rounded-full"><FileSignature className="w-5 h-5" /></div>
              <h4 className="text-xs font-bold text-slate-800">Dual Approval</h4>
              <p className="text-[10px] text-slate-400 mt-1">Independent Site & Finance approvals signed off.</p>
            </div>
            {/* Step 4 */}
            <div className="flex flex-col items-center bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400">Step 4</span>
              <div className="my-3 text-blue-900 bg-blue-50 p-2.5 rounded-full"><CreditCard className="w-5 h-5" /></div>
              <h4 className="text-xs font-bold text-slate-800">PFMS / Bank</h4>
              <p className="text-[10px] text-slate-400 mt-1">Simulated bank payment processing & UTR issuance.</p>
            </div>
            {/* Step 5 */}
            <div className="flex flex-col items-center bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400">Step 5</span>
              <div className="my-3 text-blue-900 bg-blue-50 p-2.5 rounded-full"><CheckCircle className="w-5 h-5" /></div>
              <h4 className="text-xs font-bold text-slate-800">Receipt</h4>
              <p className="text-[10px] text-slate-400 mt-1">Contractor verifies and signs receipt of bank credit.</p>
            </div>
            {/* Step 6 */}
            <div className="flex flex-col items-center bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm border-blue-200 bg-blue-50/20">
              <span className="text-[10px] uppercase font-bold text-blue-600">Step 6</span>
              <div className="my-3 text-blue-600 bg-blue-100 p-2.5 rounded-full"><Scale className="w-5 h-5" /></div>
              <h4 className="text-xs font-bold text-blue-900">Reconcile</h4>
              <p className="text-[10px] text-blue-700/80 mt-1">Rules auto-verify or flag values in real-time.</p>
            </div>
            {/* Step 7 */}
            <div className="flex flex-col items-center bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400">Step 7</span>
              <div className="my-3 text-blue-900 bg-blue-50 p-2.5 rounded-full"><Database className="w-5 h-5" /></div>
              <h4 className="text-xs font-bold text-slate-800">SHA-256</h4>
              <p className="text-[10px] text-slate-400 mt-1">State dataset hashed to construct audit trails.</p>
            </div>
            {/* Step 8 */}
            <div className="flex flex-col items-center bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm border-emerald-200 bg-emerald-50/20">
              <span className="text-[10px] uppercase font-bold text-emerald-700">Step 8</span>
              <div className="my-3 text-emerald-700 bg-emerald-100 p-2.5 rounded-full"><Link className="w-5 h-5" /></div>
              <h4 className="text-xs font-bold text-emerald-950">Algorand</h4>
              <p className="text-[10px] text-emerald-800 mt-1">Audit block anchored on immutable ledger.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Core Features */}
      <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
        <h3 className="text-2xl md:text-3xl font-black text-center text-slate-900">Key Platform Features</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-3">
            <h4 className="font-extrabold text-lg text-slate-900">Evidence Integrity</h4>
            <p className="text-sm text-slate-600">Geo-tagged photos and e-MB measurements are captured on-site and encrypted as SHA-256 hash digests, providing tamper-resistant proof of physical progress.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-3">
            <h4 className="font-extrabold text-lg text-slate-900">Dual Approval Workflow</h4>
            <p className="text-sm text-slate-600">Enforces separation of duties. Payments are unlocked only when both Site Engineers (physical proof) and Finance Officers (contract audits) sign off sequentially.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-3">
            <h4 className="font-extrabold text-lg text-slate-900">Reconciliation Engine</h4>
            <p className="text-sm text-slate-600">Our engine cross-checks values (Tender Contract vs e-MB vs Approved sum vs PFMS payment vs UTR vs Contractor receipt) to catch leaks before they happen.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-3">
            <h4 className="font-extrabold text-lg text-slate-900">Algorand Audit Anchor</h4>
            <p className="text-sm text-slate-600">Anchors compliance verification records on the blockchain ledger, establishing a fully tamper-evident audit history accessible by oversight agencies.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-3">
            <h4 className="font-extrabold text-lg text-slate-900">Real-Time Anomaly Center</h4>
            <p className="text-sm text-slate-600">Instantly creates discrepancies when rules fail. Monitors severity (Critical, High, Medium), traces transaction chains, and assigns cases for investigation.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-3">
            <h4 className="font-extrabold text-lg text-slate-900">Public Transparency</h4>
            <p className="text-sm text-slate-600">A dedicated view that permits citizens to audit road, water, or building projects in their wards without exposing sensitive financial or PII data.</p>
          </div>
        </div>
      </section>

      {/* Footer Disclaimer */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-6 mt-auto text-center border-t border-slate-800">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="text-sm font-bold text-white">TRUSTLEDGER — Smart India Hackathon 2026 Prototype</p>
          <p className="text-xs max-w-xl mx-auto leading-relaxed">
            TrustLedger does not replace India's existing procurement or payment infrastructure. It adds an independent verification and reconciliation layer that links physical work, approvals, payments and contractor receipts, while providing a tamper-resistant audit trail.
          </p>
          <div className="h-px bg-slate-800 my-4"></div>
          <p className="text-[10px] text-slate-600">
            © 2026 TrustLedger Team. Developed exclusively for SIH 2026 Evaluation.
          </p>
        </div>
      </footer>
    </div>
  );
};
