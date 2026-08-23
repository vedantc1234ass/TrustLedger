import React, { useState } from 'react';
import { useDb, Tender } from '../context/DbContext';
import { Search, Plus, Filter, FileText, ChevronRight, X } from 'lucide-react';

export const Tenders: React.FC = () => {
  const { tenders, createTender, currentUser } = useDb();
  
  // Search & Filter state
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form state
  const [formTenderId, setFormTenderId] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formDept, setFormDept] = useState('Public Works Department');
  const [formState, setFormState] = useState('Maharashtra');
  const [formDistrict, setFormDistrict] = useState('');
  const [formEstValue, setFormEstValue] = useState('');
  const [formContractor, setFormContractor] = useState('');
  const [formContractValue, setFormContractValue] = useState('');
  const [formStart, setFormStart] = useState('2026-08-24');
  const [formEnd, setFormEnd] = useState('2027-08-24');
  const [formDesc, setFormDesc] = useState('');
  const [formMilestones, setFormMilestones] = useState('4');

  // Prepopulated options
  const indianStates = ["Maharashtra", "Gujarat", "Rajasthan", "Karnataka", "Delhi", "Tamil Nadu", "Uttar Pradesh"];
  const departments = [
    "Public Works Department",
    "Rural Development Department",
    "Urban Development Department",
    "Water Resources Department",
    "Health Department"
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formTenderId || !formTitle || !formEstValue || !formContractor || !formContractValue) {
      alert("Please fill in all required fields.");
      return;
    }

    createTender({
      id: formTenderId,
      title: formTitle,
      department: formDept,
      state: formState,
      district: formDistrict || 'District Center',
      estimatedValue: Number(formEstValue),
      contractor: formContractor,
      contractValue: Number(formContractValue),
      startDate: formStart,
      endDate: formEnd,
      description: formDesc || 'No details provided.',
      numMilestones: Number(formMilestones)
    });

    // Reset Form
    setFormTenderId('');
    setFormTitle('');
    setFormDistrict('');
    setFormEstValue('');
    setFormContractor('');
    setFormContractValue('');
    setFormDesc('');
    setShowCreateModal(false);
  };

  const generateMockId = () => {
    const stateCode = formState.substring(0,2).toUpperCase();
    const deptCode = formDept === 'Public Works Department' ? 'PWD' : 
                     formDept === 'Health Department' ? 'HLT' : 
                     formDept === 'Water Resources Department' ? 'WTR' : 'RD';
    const rand = Math.floor(100 + Math.random() * 900);
    setFormTenderId(`TL-${stateCode}-${deptCode}-2026-${rand}`);
  };

  // Filter Logic
  const filteredTenders = tenders.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
                        t.id.toLowerCase().includes(search.toLowerCase()) ||
                        t.contractor.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter ? t.department === deptFilter : true;
    const matchState = stateFilter ? t.state === stateFilter : true;
    return matchSearch && matchDept && matchState;
  });

  return (
    <div className="space-y-6">
      {/* Search & Actions Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-1 items-center gap-3 max-w-md relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tenders by Title, ID, Contractor..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Dept filter */}
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none"
          >
            <option value="">All Departments</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>

          {/* State filter */}
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none"
          >
            <option value="">All States</option>
            {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          {/* Create Button (restricted to admin) */}
          {currentUser?.role === 'Department Admin' && (
            <button
              onClick={() => { setShowCreateModal(true); generateMockId(); }}
              className="bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold py-2 px-4 rounded-lg shadow-sm flex items-center gap-1.5 transition"
            >
              <Plus className="w-4 h-4" />
              Create Tender
            </button>
          )}
        </div>
      </div>

      {/* Tenders Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-5">Tender ID</th>
                <th className="py-3 px-5">Project Details</th>
                <th className="py-3 px-5">Department</th>
                <th className="py-3 px-5">State / District</th>
                <th className="py-3 px-5 text-right">Tender Value</th>
                <th className="py-3 px-5">Awarded Contractor</th>
                <th className="py-3 px-5 text-center">Status</th>
                <th className="py-3 px-5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredTenders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 font-medium">
                    No matching tenders found on file.
                  </td>
                </tr>
              ) : (
                filteredTenders.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/50 transition">
                    <td className="py-3.5 px-5 font-bold text-blue-900">{t.id}</td>
                    <td className="py-3.5 px-5">
                      <p className="font-extrabold text-slate-800 leading-snug">{t.title}</p>
                      <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">Start: {t.startDate}</span>
                    </td>
                    <td className="py-3.5 px-5 font-medium text-slate-600">{t.department}</td>
                    <td className="py-3.5 px-5">
                      <span className="font-semibold text-slate-800 block">{t.state}</span>
                      <span className="text-[10px] text-slate-400 block">{t.district}</span>
                    </td>
                    <td className="py-3.5 px-5 text-right font-black text-slate-900">
                      ₹{t.contractValue.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-5 font-semibold text-slate-700">{t.contractor}</td>
                    <td className="py-3.5 px-5 text-center">
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                        {t.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-center">
                      <div className="flex justify-center items-center gap-1.5">
                        <button className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded font-bold text-[10px] transition">
                          View
                        </button>
                        <button className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded font-bold text-[10px] transition">
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Tender Modal Dialog */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-30 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-extrabold text-sm text-blue-950 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-900" />
                Initialize New Project Tender
              </h3>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-100 rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Tender ID <span className="text-red-500">*</span></label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formTenderId}
                      onChange={(e) => setFormTenderId(e.target.value)}
                      placeholder="e.g. TL-MH-PWD-2026-009"
                      className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                      required
                    />
                    <button
                      type="button"
                      onClick={generateMockId}
                      className="px-2 bg-slate-100 border border-slate-350 hover:bg-slate-200 text-[10px] font-bold text-slate-700 rounded-lg transition"
                    >
                      Gen ID
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Tender Title / Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Pune Urban Drainage System Upgrade"
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Department <span className="text-red-500">*</span></label>
                  <select
                    value={formDept}
                    onChange={(e) => setFormDept(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-850 focus:outline-none focus:border-blue-500"
                  >
                    {departments.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">State <span className="text-red-500">*</span></label>
                  <select
                    value={formState}
                    onChange={(e) => setFormState(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-850 focus:outline-none focus:border-blue-500"
                  >
                    {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">District</label>
                  <input
                    type="text"
                    value={formDistrict}
                    onChange={(e) => setFormDistrict(e.target.value)}
                    placeholder="e.g. Pune City Central"
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Estimated Tender Value (₹) <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    value={formEstValue}
                    onChange={(e) => setFormEstValue(e.target.value)}
                    placeholder="e.g. 5000000"
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Contractor Awardee <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={formContractor}
                    onChange={(e) => setFormContractor(e.target.value)}
                    placeholder="e.g. Malhotra Infrastructure Ltd."
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Award Value (Contract Value ₹) <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    value={formContractValue}
                    onChange={(e) => setFormContractValue(e.target.value)}
                    placeholder="e.g. 4800000"
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Start Date</label>
                  <input
                    type="date"
                    value={formStart}
                    onChange={(e) => setFormStart(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">End Date</label>
                  <input
                    type="date"
                    value={formEnd}
                    onChange={(e) => setFormEnd(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Number of Milestones</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={formMilestones}
                    onChange={(e) => setFormMilestones(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Detailed Description</label>
                <textarea
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Enter detailed scopes of works..."
                  rows={3}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                ></textarea>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3 -mx-6 -mb-6">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 text-white text-xs font-bold rounded-lg hover:bg-blue-800 shadow-sm transition"
                >
                  Save and Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
