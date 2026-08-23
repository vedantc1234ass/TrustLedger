import React, { useState } from 'react';
import { useDb, UserRole } from '../context/DbContext';
import { ShieldAlert, User, Lock, Briefcase, Eye } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: (role: UserRole) => void;
  onGoBack: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onGoBack }) => {
  const { login } = useDb();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('Department Admin');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const demoAccounts = [
    { role: 'Department Admin' as UserRole, email: 'admin@gov.in', password: 'admin123', label: 'Admin (Amit Desai)' },
    { role: 'Site Engineer' as UserRole, email: 'engineer@gov.in', password: 'engineer123', label: 'Engineer (Rajesh Patil)' },
    { role: 'Finance Officer' as UserRole, email: 'finance@gov.in', password: 'finance123', label: 'Finance (Priya Sharma)' },
    { role: 'Contractor' as UserRole, email: 'contractor@gov.in', password: 'contractor123', label: 'Contractor (Karan Malhotra)' },
    { role: 'Auditor' as UserRole, email: 'auditor@gov.in', password: 'auditor123', label: 'Auditor (Dr. Suresh)' },
    { role: 'Citizen / Public Viewer' as UserRole, email: 'citizen@gov.in', password: 'citizen123', label: 'Public Citizen (Ramesh)' },
  ];

  const handleQuickFill = (acc: typeof demoAccounts[0]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setRole(acc.role);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in both Email and Password fields.');
      return;
    }

    const success = login(email, password, role);
    if (success) {
      onLoginSuccess(role);
    } else {
      setError('Invalid email or password for the selected role. Please double check.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center py-12 px-6 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-xl p-8 space-y-6 relative overflow-hidden">
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-blue-900"></div>

        {/* Branding header */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-blue-50 text-blue-900 rounded-xl flex items-center justify-center font-bold">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-black text-blue-950">TRUSTLEDGER</h2>
          <p className="text-xs text-slate-500 font-semibold tracking-wide">
            Construction Payment Integrity & Audit Platform
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-lg flex items-start gap-2">
            <ShieldAlert className="w-4.5 h-4.5 text-red-600 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">Government Email / User ID</label>
            <div className="relative">
              <User className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="enter user ID (e.g. admin@gov.in)"
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">Credential Password</label>
            <div className="relative">
              <Lock className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Role selector dropdown */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">Designated System Role</label>
            <div className="relative">
              <Briefcase className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none"
              >
                <option value="Department Admin">Department Admin</option>
                <option value="Site Engineer">Site Engineer</option>
                <option value="Finance Officer">Finance Officer</option>
                <option value="Contractor">Contractor</option>
                <option value="Auditor">Auditor</option>
                <option value="Citizen / Public Viewer">Citizen / Public Viewer</option>
              </select>
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-2 flex flex-col gap-2">
            <button
              type="submit"
              className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-2.5 rounded-lg text-sm shadow hover:shadow-md transition"
            >
              Sign In to Dashboard
            </button>
            <button
              type="button"
              onClick={onGoBack}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-lg text-sm transition"
            >
              Back to Home Page
            </button>
          </div>
        </form>

        {/* Quick Fill section for Demonstration */}
        <div className="border-t border-slate-200 pt-5 space-y-3">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center">
            Demo Portal Quick-Fill Roles
          </p>
          <div className="grid grid-cols-2 gap-2">
            {demoAccounts.map((acc, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleQuickFill(acc)}
                className="text-left px-2.5 py-1.5 bg-slate-50 hover:bg-blue-50 hover:text-blue-900 border border-slate-250 rounded text-[10px] font-bold text-slate-600 transition truncate"
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-[10px] text-slate-400 text-center">
          Prototype Demo • Secure Sandbox API Simulated Mode
        </p>
      </div>
    </div>
  );
};
