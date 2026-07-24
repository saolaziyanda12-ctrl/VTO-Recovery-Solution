'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Mail, Shield, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide valid login credentials.');
      return;
    }
    setError('');
    // Redirect to main dashboard
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen w-full bg-[#0F2942] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header Header Banner */}
        <div className="bg-slate-900 p-8 text-center text-white space-y-2 border-b border-slate-800">
          <div className="inline-flex p-3 bg-orange-500/10 text-orange-500 rounded-xl mb-1">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-extrabold tracking-wider text-slate-100">VTO RECOVERY SOLUTIONS</h1>
          <p className="text-xs text-slate-400 font-medium">Debt Collection & Account Management System</p>
        </div>

        {/* Login Form */}
        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg flex items-center gap-2 text-rose-700 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="flex items-center border border-slate-200 rounded-lg px-3 py-2.5 bg-slate-50 focus-within:bg-white focus-within:border-slate-400 transition-all">
                <Mail className="w-4 h-4 text-slate-400 mr-2.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@vtorecovery.co.za"
                  className="bg-transparent w-full text-xs text-slate-800 font-medium focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <a href="#" className="text-[11px] font-semibold text-orange-600 hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="flex items-center border border-slate-200 rounded-lg px-3 py-2.5 bg-slate-50 focus-within:bg-white focus-within:border-slate-400 transition-all">
                <Lock className="w-4 h-4 text-slate-400 mr-2.5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="bg-transparent w-full text-xs text-slate-800 font-medium focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-lg shadow-md hover:shadow-lg transition-all uppercase tracking-wider mt-2"
            >
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-[11px] text-slate-400">
              Authorized personnel only. All access attempts are logged and monitored.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}