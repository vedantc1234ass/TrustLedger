import React, { useState } from 'react';
import { useDb, Evidence as DbEvidence } from '../context/DbContext';
import { Search, Camera, Database, MapPin, Eye, ExternalLink, ShieldCheck } from 'lucide-react';

export const Evidence: React.FC = () => {
  const { evidence, projects } = useDb();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [selectedEv, setSelectedEv] = useState<DbEvidence | null>(null);

  // Filter evidence
  const filteredEvidence = evidence.filter(e => {
    const prj = projects.find(p => p.id === e.projectId);
    const matchSearch = e.description.toLowerCase().includes(search.toLowerCase()) ||
                        e.projectId.toLowerCase().includes(search.toLowerCase()) ||
                        e.milestoneId.toLowerCase().includes(search.toLowerCase()) ||
                        (prj && prj.name.toLowerCase().includes(search.toLowerCase()));
    const matchType = typeFilter ? e.evidenceType === typeFilter : true;
    return matchSearch && matchType;
  });

  const getProjectName = (projectId: string) => {
    const prj = projects.find(p => p.id === projectId);
    return prj ? prj.name : 'Unknown Project';
  };

  return (
    <div className="space-y-6">
      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-blue-50 text-blue-900 p-2.5 rounded-lg">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Evidence Files</span>
            <span className="text-lg font-black text-slate-900">{evidence.length} Verified</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-emerald-50 text-emerald-700 p-2.5 rounded-lg">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">SHA-256 Hashes</span>
            <span className="text-lg font-black text-emerald-800">{evidence.filter(e => e.hash).length} Secured</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-blue-50 text-blue-900 p-2.5 rounded-lg">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Geotagged Locations</span>
            <span className="text-lg font-black text-slate-900">{evidence.filter(e => e.latitude).length} Calibrated</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-3 max-w-md relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search evidence by Project, Milestone, description..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
          />
        </div>

        <div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none"
          >
            <option value="">All Evidence Types</option>
            <option value="Site Photograph">Site Photograph</option>
            <option value="e-MB Record">e-MB Record</option>
            <option value="Measurement Document">Measurement Document</option>
            <option value="Completion Certificate">Completion Certificate</option>
            <option value="Inspection Report">Inspection Report</option>
          </select>
        </div>
      </div>

      {/* Evidence Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-5">Evidence ID</th>
                <th className="py-3 px-5">Project & Milestone</th>
                <th className="py-3 px-5">Details / Description</th>
                <th className="py-3 px-5">Geo Coordinates</th>
                <th className="py-3 px-5">SHA-256 Hash Integrity</th>
                <th className="py-3 px-5">Uploaded Date</th>
                <th className="py-3 px-5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredEvidence.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 font-medium">
                    No verified evidence logs found on file.
                  </td>
                </tr>
              ) : (
                filteredEvidence.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-50/50 transition">
                    <td className="py-3.5 px-5 font-bold text-slate-800">{e.id}</td>
                    <td className="py-3.5 px-5">
                      <span className="font-extrabold text-slate-900 block leading-tight">{getProjectName(e.projectId)}</span>
                      <span className="text-[10px] text-blue-900 font-bold block mt-0.5">Milestone: {e.milestoneId}</span>
                    </td>
                    <td className="py-3.5 px-5 max-w-xs">
                      <span className="font-extrabold text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded text-[10px] inline-block mb-1">
                        {e.evidenceType}
                      </span>
                      <p className="text-slate-655 leading-relaxed truncate" title={e.description}>{e.description}</p>
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-1 text-[10px] text-slate-600 font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-red-500" />
                        <span>Lat: {e.latitude}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 pl-4.5 mt-0.5">Lng: {e.longitude}</div>
                    </td>
                    <td className="py-3.5 px-5 font-mono text-[9px] text-emerald-800 bg-emerald-50/20 max-w-[150px] truncate break-all" title={e.hash}>
                      {e.hash ? (
                        <div className="flex items-center gap-1 font-bold">
                          <Database className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                          <span>{e.hash.slice(0, 15)}...</span>
                        </div>
                      ) : (
                        <span className="text-red-600 font-bold font-sans">MISSING HASH</span>
                      )}
                    </td>
                    <td className="py-3.5 px-5 text-slate-500">
                      <span className="block font-semibold">{e.dateUploaded.split(' ')[0]}</span>
                      <span className="text-[9px] text-slate-400 block mt-0.5">{e.dateUploaded.split(' ').slice(1).join(' ')}</span>
                    </td>
                    <td className="py-3.5 px-5 text-center">
                      <button
                        onClick={() => setSelectedEv(e)}
                        className="px-2.5 py-1 bg-blue-50 text-blue-900 border border-blue-100 hover:bg-blue-100 rounded font-bold text-[10px] transition inline-flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3" />
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspect Evidence Modal Dialog */}
      {selectedEv && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-30 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg border border-slate-200 overflow-hidden flex flex-col">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h4 className="font-extrabold text-sm text-blue-950">
                Inspect Document Integrity — {selectedEv.id}
              </h4>
              <button onClick={() => setSelectedEv(null)} className="text-slate-400 hover:text-slate-650">
                ×
              </button>
            </div>
            
            <div className="p-5 space-y-4">
              {/* Photo representation */}
              <div className="relative h-48 w-full rounded-lg bg-slate-100 overflow-hidden border border-slate-200 flex items-center justify-center">
                <img 
                  src={selectedEv.photoUrl} 
                  alt="Evidence field check"
                  className="object-cover w-full h-full"
                />
                <span className="absolute bottom-2 left-2 bg-slate-900/80 text-white font-mono text-[9px] px-2 py-0.5 rounded">
                  Geotag: {selectedEv.latitude}, {selectedEv.longitude}
                </span>
              </div>

              {/* Data checklist */}
              <div className="space-y-3.5 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Project context</span>
                  <p className="font-extrabold text-slate-800">{getProjectName(selectedEv.projectId)} ({selectedEv.projectId})</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase">Milestone Package</span>
                    <p className="font-extrabold text-slate-800">{selectedEv.milestoneId}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase">Document classification</span>
                    <p className="font-extrabold text-blue-900">{selectedEv.evidenceType}</p>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Verification description</span>
                  <p className="text-slate-650 leading-relaxed font-medium bg-slate-50 p-2.5 rounded-lg border border-slate-150">
                    {selectedEv.description}
                  </p>
                </div>

                {selectedEv.hash && (
                  <div className="p-3 border border-emerald-250 bg-emerald-50/20 rounded-lg">
                    <span className="text-[10px] font-black text-emerald-950 uppercase block mb-1">
                      SHA-256 Ledger Certificate (IMMUTABLE HASH)
                    </span>
                    <p className="text-[10px] font-mono break-all text-emerald-800 font-bold">{selectedEv.hash}</p>
                  </div>
                )}
                
                <div className="text-[10px] text-slate-400 flex justify-between pt-1">
                  <span>Signer: {selectedEv.uploadedBy}</span>
                  <span>Date: {selectedEv.dateUploaded}</span>
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedEv(null)}
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-lg shadow-sm transition"
              >
                Close Compliance File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
