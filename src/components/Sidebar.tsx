import React from 'react';
import { useDb } from '../context/DbContext';
import { 
  LayoutDashboard, FileText, Briefcase, GitPullRequest, Camera, 
  FileCheck, CreditCard, Scale, AlertTriangle, Link, Globe, 
  BarChart3, Users, Settings, HelpCircle, Activity, LogOut, User, UserCheck
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  setShowHelpModal: (show: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, setShowHelpModal }) => {
  const { currentUser, logout } = useDb();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, public: false },
    { id: 'tenders', label: 'Government Tenders', icon: FileText, public: false },
    { id: 'projects', label: 'Projects', icon: Briefcase, public: false },
    { id: 'contractors', label: 'Hired Contractors', icon: UserCheck, public: false },
    { id: 'milestones', label: 'Milestones', icon: GitPullRequest, public: false },
    { id: 'evidence', label: 'Evidence', icon: Camera, public: false },
    { id: 'approvals', label: 'Approvals', icon: FileCheck, public: false },
    { id: 'payments', label: 'Payments', icon: CreditCard, public: false },
    { id: 'reconciliation', label: 'Reconciliation', icon: Scale, public: false },
    { id: 'anomalies', label: 'Anomalies', icon: AlertTriangle, public: false },
    { id: 'audit', label: 'Audit Ledger', icon: Link, public: false },
    { id: 'transparency', label: 'Public Transparency', icon: Globe, public: true },
    { id: 'reports', label: 'Reports', icon: BarChart3, public: false },
    { id: 'users', label: 'Users & Roles', icon: Users, public: false },
    { id: 'settings', label: 'Settings', icon: Settings, public: false },
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
  };

  const handleLogout = () => {
    logout();
    setCurrentPage('landing');
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 h-screen fixed left-0 top-0 z-20">
      {/* Brand Logo Header */}
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <div className="bg-blue-600 text-white p-1.5 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
          </svg>
        </div>
        <div>
          <h1 className="font-extrabold text-lg text-white tracking-wider">TrustLedger</h1>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold block">SIH 2026 Prototype</span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          // If public viewer, hide non-public items
          if (currentUser?.role === 'Citizen / Public Viewer' && !item.public) {
            return null;
          }
          
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                isActive 
                  ? 'bg-blue-600 text-white font-semibold' 
                  : 'hover:bg-slate-800 hover:text-white text-slate-400'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
              {item.label}
              {item.id === 'anomalies' && !isActive && (
                <span className="ml-auto bg-red-900 text-red-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  5
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Footer Section */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/50 space-y-4">
        {/* Help, Status */}
        <div className="grid grid-cols-2 gap-2">
          <button 
            onClick={() => setShowHelpModal(true)}
            className="flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Help
          </button>
          <div className="flex items-center justify-center gap-1.5 py-2 px-2 text-xs text-emerald-400 font-semibold bg-emerald-950/20 border border-emerald-900/50 rounded-lg">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            Active
          </div>
        </div>

        {/* User Info & Logout */}
        {currentUser ? (
          <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
              {currentUser.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-400 truncate">{currentUser.role}</p>
            </div>
            <button 
              onClick={handleLogout}
              title="Logout" 
              className="text-slate-400 hover:text-red-400 p-1 hover:bg-slate-800 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setCurrentPage('login')}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
          >
            <User className="w-4 h-4" />
            Sign In
          </button>
        )}
      </div>
    </aside>
  );
};
