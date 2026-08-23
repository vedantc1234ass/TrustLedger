import React from 'react';
import { useDb } from '../context/DbContext';
import { Users, Shield, Briefcase, Mail } from 'lucide-react';

export const UsersPage: React.FC = () => {
  const { users } = useDb();

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-2">
        <h3 className="text-sm font-extrabold text-slate-900 uppercase">System Directories — Designated Identities</h3>
        <p className="text-xs text-slate-500 leading-relaxed font-medium">
          A list of personnel registered within the TrustLedger integrity check matrix. Roles determine specific actions (milestone uploads, banking requests, anomaly clearing).
        </p>
      </div>

      {/* Directory Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((u) => (
          <div key={u.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-900 font-extrabold flex items-center justify-center text-sm shadow-sm border border-blue-100">
                {u.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 leading-snug">{u.name}</h4>
                <span className="text-[10px] text-slate-400 font-bold block mt-0.5 uppercase tracking-wider">{u.id}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs font-medium text-slate-650 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-900" />
                <span>Role: <strong>{u.role}</strong></span>
              </div>
              {u.department && (
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span>Dept: <strong>{u.department}</strong></span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="truncate">Email: <strong>{u.email}</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
