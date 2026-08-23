import React, { useState } from 'react';
import { useDb } from '../context/DbContext';
import { Users, UserCheck, ShieldAlert, Award, Search, Plus, MapPin, X } from 'lucide-react';

export const Contractors: React.FC = () => {
  const { projects, anomalies, addNotification } = useDb();

  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [license, setLicense] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Preloaded contractor directories
  const [contractorsList, setContractorsList] = useState([
    { id: 'CON-001', name: 'Malhotra Infrastructure Ltd.', license: 'LIC-MH-2015-883', state: 'Maharashtra', email: 'contact@malhotrainfra.in', phone: '+91 98330 12345' },
    { id: 'CON-002', name: 'Decent Builders & Developers', license: 'LIC-MH-2018-402', state: 'Maharashtra', email: 'info@decentbuilders.co.in', phone: '+91 99201 54321' },
    { id: 'CON-003', name: 'Apex Water Works Ltd.', license: 'LIC-MH-2020-192', state: 'Maharashtra', email: 'operations@apexwater.in', phone: '+91 97554 88390' },
    { id: 'CON-004', name: 'Metro Shapers Corp.', license: 'LIC-MH-2012-701', state: 'Maharashtra', email: 'tenders@metroshapers.com', phone: '+91 91672 38490' },
    { id: 'CON-005', name: 'Thar Builders Private Ltd.', license: 'LIC-RJ-2019-332', state: 'Rajasthan', email: 'support@tharbuilders.com', phone: '+91 95400 12893' },
    { id: 'CON-006', name: 'Karnataka Tech Builders', license: 'LIC-KA-2021-089', state: 'Karnataka', email: 'admin@katechbuilders.in', phone: '+91 80234 56789' }
  ]);

  // Calculate stats for each contractor based on live projects and anomalies
  const getContractorStats = (cName: string) => {
    const contractorProjects = projects.filter(p => p.contractor === cName);
    const contractorAnomalies = anomalies.filter(a => {
      const p = projects.find(proj => proj.id === a.projectId);
      return p?.contractor === cName && a.status !== 'Resolved';
    });

    const activeProjectsCount = contractorProjects.filter(p => p.status === 'In Progress').length;
    const completedProjectsCount = contractorProjects.filter(p => p.status === 'Completed').length;
    const totalContractVal = contractorProjects.reduce((sum, p) => sum + p.contractValue, 0);

    // Dynamic compliance score: starts at 100, drops by 20 for each active anomaly
    const anomalyCount = contractorAnomalies.length;
    const complianceScore = Math.max(0, 100 - (anomalyCount * 25));

    return {
      activeProjectsCount,
      completedProjectsCount,
      totalContractVal,
      anomalyCount,
      complianceScore
    };
  };

  const handleSaveContractor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !license || !email) {
      alert("Please fill out all required fields.");
      return;
    }

    const newId = `CON-${100 + contractorsList.length + 1}`;
    const newContractor = {
      id: newId,
      name,
      license,
      state,
      email,
      phone: phone || '+91 99999 88888'
    };

    setContractorsList(prev => [...prev, newContractor]);
    addNotification(`New contractor ${name} hired/registered under license ${license}.`, '/contractors');

    // Reset Form
    setName('');
    setLicense('');
    setEmail('');
    setPhone('');
    setShowAddModal(false);
  };

  const filteredContractors = contractorsList.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.license.toLowerCase().includes(search.toLowerCase()) ||
    c.state.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search & Actions Header */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-3 max-w-md relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contractors by Name, License or State..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
          />
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold py-2 px-4 rounded-lg shadow-sm flex items-center gap-1.5 transition"
        >
          <Plus className="w-4 h-4" />
          Hire/Add Contractor
        </button>
      </div>

      {/* Contractors Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContractors.map((c) => {
          const stats = getContractorStats(c.name);

          return (
            <div key={c.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow transition-all duration-300">
              {/* Card Accent based on Compliance */}
              <div className={`h-1.5 w-full ${
                stats.complianceScore >= 80 ? 'bg-emerald-600' : 
                stats.complianceScore >= 50 ? 'bg-amber-500' : 'bg-red-650'
              }`}></div>

              <div className="p-5 space-y-4 flex-1">
                {/* Header */}
                <div className="flex justify-between items-start gap-2">
                  <div className="space-y-1">
                    <span className="text-[9px] bg-slate-100 text-slate-550 font-extrabold px-2 py-0.5 rounded uppercase">
                      {c.id}
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-900 leading-snug">{c.name}</h4>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-450 flex-shrink-0" />
                    <span>State: {c.state}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-slate-450 flex-shrink-0" />
                    <span>License: {c.license}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-400">Tel:</span>
                    <span>{c.phone}</span>
                  </div>
                </div>

                {/* dynamic specs grid */}
                <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-[10px]">
                  <div>
                    <span className="text-slate-400 font-bold block">ACTIVE PRJS</span>
                    <span className="font-extrabold text-slate-900">{stats.activeProjectsCount}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block">TOTAL VALUE</span>
                    <span className="font-extrabold text-slate-900">₹{(stats.totalContractVal / 10000000).toFixed(2)} Cr</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block">COMPLIANCE</span>
                    <span className={`font-black ${
                      stats.complianceScore >= 80 ? 'text-emerald-700' :
                      stats.complianceScore >= 50 ? 'text-amber-600' : 'text-red-700'
                    }`}>{stats.complianceScore}%</span>
                  </div>
                </div>

                {/* Active warning banner if compliance is low */}
                {stats.anomalyCount > 0 && (
                  <div className="bg-red-50 border border-red-200 text-red-700 p-2.5 rounded-lg text-[10px] flex items-center gap-2 font-bold uppercase">
                    <ShieldAlert className="w-4 h-4 text-red-650 flex-shrink-0" />
                    <span>{stats.anomalyCount} Active Anomaly Violations Flagged</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Contractor Modal Dialog */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-30 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h4 className="font-extrabold text-sm text-blue-950 flex items-center gap-2">
                <Users className="w-4.5 h-4.5 text-blue-900" />
                Register Hired Contractor Profile
              </h4>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-650">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSaveContractor} className="p-5 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Contractor Agency Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Swastik Infrastructure Corp."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Government License Number <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={license}
                  onChange={(e) => setLicense(e.target.value)}
                  placeholder="e.g. LIC-MH-2026-990"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">State Jurisdiction <span className="text-red-500">*</span></label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-850 focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Contact Email Address <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. contact@agency.in"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Contact Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 99888 77777"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 text-white text-xs font-bold rounded-lg hover:bg-blue-800 shadow-sm transition"
                >
                  Register Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
