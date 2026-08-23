import React, { useState } from 'react';
import { useDb, Project } from '../context/DbContext';
import { Search, Briefcase, Calendar, MapPin, IndianRupee, ShieldAlert, BadgeCheck, Zap } from 'lucide-react';

export const Projects: React.FC = () => {
  const { projects, milestones } = useDb();

  const [search, setSearch] = useState('');
  const [selectedPrj, setSelectedPrj] = useState<Project | null>(null);

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase()) ||
    p.contractor.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectProject = (project: Project) => {
    setSelectedPrj(selectedPrj?.id === project.id ? null : project);
  };

  // Get project milestones status list for the timeline
  const getProjectMilestones = (projectId: string) => {
    return milestones.filter(m => m.projectId === projectId).sort((a, b) => a.id.localeCompare(b.id));
  };

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-3 max-w-md relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search active projects..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
          />
        </div>
        <div className="text-xs font-bold text-slate-500">
          Showing {filteredProjects.length} of {projects.length} Active Infrastructure Tasks
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((p) => {
          const mList = getProjectMilestones(p.id);
          const isSelected = selectedPrj?.id === p.id;

          return (
            <div 
              key={p.id}
              onClick={() => handleSelectProject(p)}
              className={`bg-white rounded-xl border transition-all cursor-pointer overflow-hidden relative shadow-sm ${
                isSelected 
                  ? 'border-blue-500 ring-1 ring-blue-500 shadow-md' 
                  : 'border-slate-200 hover:border-slate-350 hover:shadow'
              }`}
            >
              {/* Top Accent Indicator based on Risk */}
              <div className={`h-1.5 w-full ${
                p.riskStatus === 'High' ? 'bg-red-600' : 
                p.riskStatus === 'Medium' ? 'bg-amber-500' : 'bg-emerald-600'
              }`}></div>

              <div className="p-5 space-y-4">
                {/* Header */}
                <div className="flex justify-between items-start gap-2">
                  <div className="space-y-1">
                    <span className="text-[9px] bg-slate-100 text-slate-500 font-extrabold px-2 py-0.5 rounded uppercase">
                      {p.id}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 leading-snug">{p.name}</h3>
                  </div>
                </div>

                {/* Location and Contractor */}
                <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span>{p.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span>{p.contractor}</span>
                  </div>
                </div>

                {/* Financial overview */}
                <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block">CONTRACT VALUE</span>
                    <span className="font-black text-slate-900">₹{p.contractValue.toLocaleString('en-IN')}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block">PAID OUT</span>
                    <span className="font-black text-emerald-700">₹{p.paidAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-extrabold text-slate-700">
                    <span>Physical Progress</span>
                    <span>{p.completionPercentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-blue-600 h-full transition-all duration-500" 
                      style={{ width: `${p.completionPercentage}%` }}
                    ></div>
                  </div>
                </div>

                {/* Bottom Badges */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px] font-bold">
                  <span className="text-slate-500">
                    {p.completedMilestones} / {p.totalMilestones} Milestones Done
                  </span>
                  
                  {/* Risk Badge */}
                  <span className={`px-2 py-0.5 rounded-full flex items-center gap-1 ${
                    p.riskStatus === 'High' ? 'bg-red-50 text-red-700 border border-red-200' : 
                    p.riskStatus === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 
                    'bg-emerald-50 text-emerald-750 border border-emerald-250'
                  }`}>
                    {p.riskStatus} Risk
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Project Details Drawer / Explander Timeline */}
      {selectedPrj && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6 animate-fadeIn">
          <div className="border-b border-slate-200 pb-4 flex justify-between items-center">
            <div>
              <h3 className="text-base font-extrabold text-blue-950">Detailed Project Execution Timeline</h3>
              <p className="text-xs text-slate-500">Project: {selectedPrj.name} • Tender ID: {selectedPrj.tenderId}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Remaining Liability:</span>
              <span className="text-xs font-black text-slate-900 bg-slate-100 px-2 py-1 rounded">
                ₹{selectedPrj.remainingAmount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Timeline Visual */}
          <div className="relative pt-6 pb-2">
            {/* Connection Line */}
            <div className="absolute top-[48px] left-[5%] right-[5%] h-1 bg-slate-200 -translate-y-1/2 z-0 hidden md:block"></div>

            <div className="grid grid-cols-2 md:grid-cols-6 gap-6 relative z-10 text-center">
              {/* Event 1: Tender Awarded */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold shadow-md border-4 border-white mb-2">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold text-slate-800 block">Tender Awarded</span>
                <span className="text-[10px] text-slate-400 mt-0.5">Contract Settled</span>
              </div>

              {/* Event 2: Work Started */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold shadow-md border-4 border-white mb-2">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold text-slate-800 block">Work Started</span>
                <span className="text-[10px] text-slate-400 mt-0.5">Mobilization Complete</span>
              </div>

              {/* Milestones rendering */}
              {getProjectMilestones(selectedPrj.id).map((m, idx) => {
                const isApproved = m.engineerStatus === 'Approved' && m.financeStatus === 'Approved';
                const isPaid = m.paymentStatus === 'Success';
                
                // Color configuration
                let bubbleBg = 'bg-slate-250 text-slate-500';
                if (isPaid) {
                  bubbleBg = 'bg-emerald-600 text-white';
                } else if (isApproved) {
                  bubbleBg = 'bg-blue-600 text-white';
                } else if (m.engineerStatus === 'Approved' || m.financeStatus === 'Approved') {
                  bubbleBg = 'bg-orange-500 text-white';
                }

                return (
                  <div key={m.id} className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-md border-4 border-white mb-2 ${bubbleBg}`}>
                      {m.id}
                    </div>
                    <span className="text-xs font-extrabold text-slate-800 block truncate w-full px-2" title={m.name}>
                      {m.name.split(' — ')[1] || m.name.split(' - ')[1] || m.name}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500 mt-0.5">
                      {isPaid ? 'Paid' : isApproved ? 'Approved' : 'Pending'} • ₹{(m.value / 10000000).toFixed(2)} Cr
                    </span>
                  </div>
                );
              })}

              {/* Final Completion node */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-md border-4 border-white mb-2 ${
                  selectedPrj.completionPercentage === 100 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-400'
                }`}>
                  🏁
                </div>
                <span className="text-xs font-extrabold text-slate-800 block">Project Complete</span>
                <span className="text-[10px] text-slate-450 mt-0.5">Handover & Closure</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
