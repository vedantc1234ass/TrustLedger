import React, { useState } from 'react';
import { DbProvider, useDb } from './context/DbContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { LoginScreen } from './components/LoginScreen';

// Page imports
import { Dashboard } from './pages/Dashboard';
import { Tenders } from './pages/Tenders';
import { Projects } from './pages/Projects';
import { Milestones } from './pages/Milestones';
import { Evidence } from './pages/Evidence';
import { Approvals } from './pages/Approvals';
import { Payments } from './pages/Payments';
import { ReconciliationPage } from './pages/Reconciliation';
import { Anomalies } from './pages/Anomalies';
import { AuditLedger } from './pages/AuditLedger';
import { PublicTransparency } from './pages/PublicTransparency';
import { Reports } from './pages/Reports';
import { UsersPage } from './pages/Users';
import { SettingsPage } from './pages/Settings';
import { Contractors } from './pages/Contractors';
import { ShieldCheck, Info, X } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { currentUser, setCurrentUser } = useDb();
  
  // Navigation Routing States
  const [currentPage, setCurrentPage] = useState<string>(() => {
    const savedUser = localStorage.getItem('tl_current_user');
    return savedUser ? 'dashboard' : 'landing';
  });

  // Share project filter selection across pages
  const [selectedProjectFilter, setSelectedProjectFilter] = useState<string>('');

  // Modals state
  const [showHelpModal, setShowHelpModal] = useState(false);

  const handleStartDemo = () => {
    // Force login as Department Admin directly to quickly experience the demo flow
    setCurrentPage('login');
  };

  const handleGoToPublic = () => {
    // Log out current user and set role to citizen read-only
    setCurrentUser({
      id: 'u6',
      name: 'Public Guest',
      email: 'citizen@gov.in',
      role: 'Citizen / Public Viewer'
    });
    setCurrentPage('transparency');
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'tenders':
        return <Tenders />;
      case 'projects':
        return <Projects />;
      case 'contractors':
        return <Contractors />;
      case 'milestones':
        return (
          <Milestones 
            selectedProjectFilter={selectedProjectFilter} 
            setSelectedProjectFilter={setSelectedProjectFilter} 
          />
        );
      case 'evidence':
        return <Evidence />;
      case 'approvals':
        return <Approvals />;
      case 'payments':
        return <Payments />;
      case 'reconciliation':
        return <ReconciliationPage />;
      case 'anomalies':
        return <Anomalies />;
      case 'audit':
        return <AuditLedger />;
      case 'transparency':
        return <PublicTransparency />;
      case 'reports':
        return <Reports />;
      case 'users':
        return <UsersPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  // Render standalone landing or login views
  if (currentPage === 'landing') {
    return (
      <LandingPage 
        onStartDemo={handleStartDemo} 
        onGoToPublic={handleGoToPublic} 
        onGoToLogin={() => setCurrentPage('login')} 
      />
    );
  }

  if (currentPage === 'login') {
    return (
      <LoginScreen 
        onLoginSuccess={() => setCurrentPage('dashboard')} 
        onGoBack={() => setCurrentPage('landing')} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        setShowHelpModal={setShowHelpModal}
      />

      {/* Main Panel Content Container */}
      <div className="flex-1 flex flex-col pl-64">
        {/* Top Navbar */}
        <Navbar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
          setSelectedProjectFilter={setSelectedProjectFilter}
        />

        {/* Content Body scroll container */}
        <main className="flex-1 p-6 mt-16 overflow-y-auto max-h-[calc(100vh-4rem)]">
          {renderActivePage()}
        </main>
      </div>

      {/* 4. Help Instruction Guidelines Dialog Overlay */}
      {showHelpModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h4 className="font-extrabold text-sm text-blue-950 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-900" />
                TrustLedger System Demonstration Guide
              </h4>
              <button 
                onClick={() => setShowHelpModal(false)}
                className="text-slate-400 hover:text-slate-655 p-1 hover:bg-slate-100 rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-5 space-y-4 text-xs text-slate-700 leading-relaxed font-medium">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-blue-900 uppercase block">Smart India Hackathon 2026 Core Flow</span>
                <p>
                  To showcase the platform to judges, follow this step-by-step evaluation workflow:
                </p>
              </div>

              <ol className="list-decimal pl-4 space-y-2">
                <li>
                  Log in as <strong className="text-slate-900">Department Admin</strong> (quick-fill button) and check the Tenders and Projects list.
                </li>
                <li>
                  Go to <strong className="text-slate-900">Milestones</strong>, choose the <strong className="text-slate-900">Pune Urban Road Project</strong>, click <strong className="text-slate-900">e-MB Entry</strong> on Milestone M2 and input a quantity. Then click <strong className="text-slate-900">Upload Evidence</strong> to select a photo and generate its SHA-256 hash.
                </li>
                <li>
                  Sign off using the <strong className="text-slate-900">Site Engineer</strong> account in the <strong className="text-slate-900">Approvals</strong> page.
                </li>
                <li>
                  Clear audit compliance using the <strong className="text-slate-900">Finance Officer</strong> account in the <strong className="text-slate-900">Approvals</strong> page.
                </li>
                <li>
                  Go to <strong className="text-slate-900">Payments</strong> (with Finance credentials) and click <strong className="text-slate-900">Initiate Payment</strong>. Witness the PFMS loading simulation, successful transfer state, and generated UTR token.
                </li>
                <li>
                  Switch to the <strong className="text-slate-900">Contractor</strong> account, locate the unconfirmed payout in <strong className="text-slate-900">Payments</strong>, and click <strong className="text-slate-900">Confirm Receipt</strong>.
                </li>
                <li>
                  Go to <strong className="text-slate-900">Reconciliation</strong>. Reconcile and observe that the status updates to <strong className="text-emerald-700">🟢 VERIFIED</strong>. The transaction is automatically anchored on the blockchain.
                </li>
                <li>
                  Open the <strong className="text-slate-900">Audit Ledger</strong> and click <strong className="text-slate-900">Verify Record</strong> to recalculate database hashes and confirm anchor integrity.
                </li>
              </ol>

              <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg flex gap-2">
                <Info className="w-4 h-4 text-blue-650 flex-shrink-0 mt-0.5" />
                <p className="text-[10px] text-blue-900">
                  <strong>Fraud Detection Test:</strong> Explore the preset discrepancies for Nagpur Hospital (Amount Mismatch) or Nashik Water (Duplicate Payouts) under the Reconciliation or Anomaly tabs.
                </p>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-lg shadow-sm transition"
              >
                Let's Begin Auditing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <DbProvider>
      <MainAppContent />
    </DbProvider>
  );
}
