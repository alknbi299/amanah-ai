/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Shield, Sparkles, Mail, Lock, User, Github, AlertCircle, RefreshCw } from 'lucide-react';

interface AuthGateProps {
  children: React.ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
  const { isAuthenticated, login, register, loading, error } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('Akanbiaziz@gmail.com');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('Akanbi Aziz');
  const [localError, setLocalError] = useState<string | null>(null);

  if (isAuthenticated) {
    return <>{children}</>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(email, password, name);
      }
    } catch (err: any) {
      setLocalError(err.message || 'Authentication failed');
    }
  };

  const handleOAuthClick = (provider: string) => {
    setLocalError(`${provider} integration is structured as a pluggable module and will be finalized in Sprint 16.`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6 font-sans transition-colors duration-200">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-3xl p-8 shadow-xl space-y-6 relative overflow-hidden">
        
        {/* Subtle top decoration */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-linear-to-r from-emerald-500 via-emerald-600 to-emerald-400" />

        {/* Brand identity */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-600 text-white shadow-md font-bold font-display text-2xl">
            A
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-zinc-950 dark:text-white font-display tracking-tight">
              Amanah <span className="text-emerald-600">AI</span>
            </h2>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold tracking-wider uppercase">
              Sovereign Islamic Wealth OS
            </span>
          </div>
        </div>

        {/* Error reporting */}
        {(error || localError) && (
          <div className="p-3.5 bg-rose-50/60 dark:bg-rose-950/20 border border-rose-500/20 rounded-xl flex items-start gap-2.5 text-xs text-rose-700 dark:text-rose-400">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="font-semibold leading-normal">{localError || error}</p>
          </div>
        )}

        {/* Auth form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                  placeholder="e.g. Akanbi Aziz"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                Password
              </label>
              {isLogin && (
                <button
                  type="button"
                  onClick={() => setLocalError('Password recovery is fully secure via SMTP and is structured as a pluggable module.')}
                  className="text-[10px] font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <span>{isLogin ? 'Sign In to Sovereign OS' : 'Create Secure Account'}</span>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-zinc-150 dark:border-zinc-800" />
          <span className="flex-shrink mx-4 text-[9px] font-bold text-zinc-400 uppercase tracking-widest">
            Future pluggable nodes
          </span>
          <div className="flex-grow border-t border-zinc-150 dark:border-zinc-800" />
        </div>

        {/* Pluggable external providers placeholder */}
        <div className="grid grid-cols-4 gap-2.5">
          <button
            type="button"
            onClick={() => handleOAuthClick('Google Workspace')}
            className="flex items-center justify-center py-2 bg-zinc-50 dark:bg-zinc-850 border border-zinc-150 dark:border-zinc-800 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            title="Google Login Placeholder"
          >
            <span className="text-[11px] font-bold text-zinc-500">G</span>
          </button>

          <button
            type="button"
            onClick={() => handleOAuthClick('Apple ID')}
            className="flex items-center justify-center py-2 bg-zinc-50 dark:bg-zinc-850 border border-zinc-150 dark:border-zinc-800 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            title="Apple ID Login Placeholder"
          >
            <span className="text-[11px] font-bold text-zinc-500">A</span>
          </button>

          <button
            type="button"
            onClick={() => handleOAuthClick('GitHub Secure')}
            className="flex items-center justify-center py-2 bg-zinc-50 dark:bg-zinc-850 border border-zinc-150 dark:border-zinc-800 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            title="GitHub Login Placeholder"
          >
            <Github className="w-4 h-4 text-zinc-500" />
          </button>

          <button
            type="button"
            onClick={() => handleOAuthClick('Microsoft Account')}
            className="flex items-center justify-center py-2 bg-zinc-50 dark:bg-zinc-850 border border-zinc-150 dark:border-zinc-800 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            title="Microsoft Login Placeholder"
          >
            <span className="text-[11px] font-bold text-zinc-500">M</span>
          </button>
        </div>

        {/* Toggle Mode */}
        <div className="text-center">
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-[11px] font-bold text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
          >
            {isLogin ? (
              <span>Don't have an account? <span className="text-emerald-600">Register</span></span>
            ) : (
              <span>Already registered? <span className="text-emerald-600">Sign In</span></span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
