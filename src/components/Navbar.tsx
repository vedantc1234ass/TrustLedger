import React, { useState } from 'react';
import { useDb } from '../context/DbContext';
import { Bell, Search, Info, ChevronDown, Check, X, SearchCheck } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  setSelectedProjectFilter?: (projectId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage, setSelectedProjectFilter }) => {
  const { 
    currentUser, 
    notifications, 
    clearNotification, 
    tenders, 
    projects, 
    milestones, 
    logout 
  } = useDb();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Departments list for dropdown display
  const departments = [
    "Public Works Department",
    "Rural Development Department",
    "Urban Development Department",
    "Water Resources Department",
    "Health Department"
  ];
  const [selectedDept, setSelectedDept] = useState(currentUser?.department || "Public Works Department");
  const [showDeptDropdown, setShowDeptDropdown] = useState(false);

  // Handle Search Input
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const matches: any[] = [];
    const qLower = query.toLowerCase();

    // 1. Search Tenders
    tenders.forEach(t => {
      if (t.id.toLowerCase().includes(qLower) || 
          t.title.toLowerCase().includes(qLower) || 
          t.contractor.toLowerCase().includes(qLower) ||
          t.department.toLowerCase().includes(qLower)) {
        matches.push({ type: 'Tender', id: t.id, title: t.title, targetPage: 'tenders', detail: t.contractor });
      }
    });

    // 2. Search Projects
    projects.forEach(p => {
      if (p.id.toLowerCase().includes(qLower) || 
          p.name.toLowerCase().includes(qLower) || 
          p.contractor.toLowerCase().includes(qLower)) {
        matches.push({ type: 'Project', id: p.id, title: p.name, targetPage: 'projects', detail: p.contractor });
      }
    });

    // 3. Search Milestones / UTRs
    milestones.forEach(m => {
      const prj = projects.find(p => p.id === m.projectId);
      if (m.id.toLowerCase().includes(qLower) || 
          m.name.toLowerCase().includes(qLower) || 
          (m.uTr && m.uTr.toLowerCase().includes(qLower))) {
        matches.push({ 
          type: 'Milestone', 
          id: `${m.projectId}-${m.id}`, 
          title: `${m.name} (${m.id})`, 
          targetPage: 'milestones', 
          detail: m.uTr ? `UTR: ${m.uTr}` : prj?.name 
        });
      }
    });

    setSearchResults(matches.slice(0, 8)); // limit results to 8
  };

  const handleSearchResultClick = (result: any) => {
    setSearchQuery('');
    setSearchResults([]);
    if (result.type === 'Milestone') {
      const prjId = result.id.split('-')[0];
      if (setSelectedProjectFilter) {
        setSelectedProjectFilter(prjId);
      }
      setCurrentPage('milestones');
    } else if (result.type === 'Project') {
      setCurrentPage('projects');
    } else {
      setCurrentPage(result.targetPage);
    }
  };

  const handleNotificationClick = (n: any) => {
    clearNotification(n.id);
    setShowNotifications(false);
    setCurrentPage(n.link);
  };

  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  const handleLogoutClick = () => {
    logout();
    setCurrentPage('landing');
  };

  const getPageTitle = (pageId: string) => {
    const formatted = pageId.charAt(0).toUpperCase() + pageId.slice(1);
    if (pageId === 'transparency') return 'Public Transparency';
    if (pageId === 'audit') return 'Audit Ledger';
    if (pageId === 'users') return 'Users & Roles';
    return formatted;
  };

  return (
    <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 fixed top-0 right-0 left-64 z-10">
      {/* Title & Department Indicator */}
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold text-slate-800">{getPageTitle(currentPage)}</h2>
        <div className="h-4 w-px bg-slate-300"></div>

        {/* Department Switcher */}
        <div className="relative">
          <button 
            onClick={() => setShowDeptDropdown(!showDeptDropdown)}
            className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-md transition"
          >
            <span>{selectedDept}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          
          {showDeptDropdown && (
            <div className="absolute left-0 mt-1.5 w-60 bg-white border border-slate-200 rounded-lg shadow-lg py-1 z-30">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => {
                    setSelectedDept(dept);
                    setShowDeptDropdown(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
                >
                  {dept}
                  {selectedDept === dept && <Check className="w-3.5 h-3.5 text-blue-600" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="flex-1 max-w-md mx-6 relative">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search by ID, Milestone, UTR, Contractor..."
            className="w-full pl-9 pr-4 py-1.5 bg-slate-100 border border-transparent rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => { setSearchQuery(''); setSearchResults([]); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Global Search Results Dropdown */}
        {searchResults.length > 0 && (
          <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-30 max-h-96 overflow-y-auto">
            <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100 flex items-center gap-1.5">
              <SearchCheck className="w-3.5 h-3.5 text-blue-500" />
              Global Search Matching
            </div>
            {searchResults.map((res, i) => (
              <button
                key={i}
                onClick={() => handleSearchResultClick(res)}
                className="w-full text-left px-4 py-2 hover:bg-slate-50 border-b border-slate-50 last:border-0 transition"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-800">{res.title}</span>
                  <span className="text-[9px] bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded-full uppercase">
                    {res.type}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5 flex justify-between">
                  <span>ID: {res.id}</span>
                  <span>{res.detail}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Badges, Notifications, Settings */}
      <div className="flex items-center gap-4">
        {/* Environment Badge */}
        <span className="bg-orange-100 text-orange-700 border border-orange-200 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-ping"></span>
          DEMO / SIMULATION
        </span>

        {/* Notification Bell */}
        <div className="relative">
          <button 
            onClick={() => { setShowNotifications(!showNotifications); setShowProfileDropdown(false); }}
            className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full relative transition"
          >
            <Bell className="w-4.5 h-4.5" />
            {unreadNotifsCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-30">
              <div className="p-3 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                <span className="text-xs font-bold text-slate-800">Department Alerts</span>
                {unreadNotifsCount > 0 && (
                  <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    {unreadNotifsCount} New
                  </span>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-400">
                    No notifications recorded.
                  </div>
                ) : (
                  notifications.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => handleNotificationClick(n)}
                      className={`w-full text-left p-3 border-b border-slate-100 hover:bg-slate-50 flex flex-col gap-1 transition ${
                        !n.read ? 'bg-blue-50/30' : ''
                      }`}
                    >
                      <p className={`text-xs text-slate-800 leading-normal ${!n.read ? 'font-semibold' : ''}`}>
                        {n.message}
                      </p>
                      <span className="text-[9px] text-slate-400">{n.timestamp}</span>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Badge Profile Dropdown */}
        <div className="relative">
          <button 
            onClick={() => { setShowProfileDropdown(!showProfileDropdown); setShowNotifications(false); }}
            className="flex items-center gap-1.5 focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 text-slate-700 flex items-center justify-center font-bold text-xs">
              {currentUser ? currentUser.name.split(' ').map(n => n[0]).join('') : 'C'}
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {showProfileDropdown && (
            <div className="absolute right-0 mt-3 w-48 bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-30">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-800">{currentUser ? currentUser.name : 'Guest User'}</p>
                <p className="text-[10px] text-slate-400 truncate">{currentUser ? currentUser.email : 'Public Visitor'}</p>
              </div>
              
              {currentUser ? (
                <>
                  <button 
                    onClick={() => { setCurrentPage('users'); setShowProfileDropdown(false); }} 
                    className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition"
                  >
                    View Account Profile
                  </button>
                  <button 
                    onClick={handleLogoutClick} 
                    className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-slate-50 border-t border-slate-100 flex items-center gap-1.5 transition font-semibold"
                  >
                    <X className="w-3.5 h-3.5" />
                    Sign Out System
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => { setCurrentPage('login'); setShowProfileDropdown(false); }}
                  className="w-full text-left px-4 py-2 text-xs text-blue-600 hover:bg-slate-50 font-semibold transition"
                >
                  System Sign In
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
