'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Home, Mail, Lock, LogIn, Sparkles, UserCheck, ShieldCheck, Building } from 'lucide-react';
import { UserRole } from '@/types';

export default function LoginPage() {
  const router = useRouter();
  const { loginDemoUser, switchUserRole, currentUser } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    loginDemoUser(email);
    if (currentUser?.role === 'OWNER') {
      router.push('/owner/dashboard');
    } else if (currentUser?.role === 'ADMIN') {
      router.push('/admin/dashboard');
    } else {
      router.push('/search');
    }
  };

  const handleQuickDemo = (role: UserRole, demoEmail: string) => {
    switchUserRole(role);
    loginDemoUser(demoEmail);
    if (role === 'OWNER') router.push('/owner/dashboard');
    else if (role === 'ADMIN') router.push('/admin/dashboard');
    else router.push('/search');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-floating max-w-md w-full space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
              <Home className="w-5 h-5" />
            </div>
            <span className="text-2xl font-extrabold font-outfit text-slate-900">
              Urban<span className="text-blue-600">Nest</span>
            </span>
          </Link>
          <h2 className="text-xl font-bold text-slate-900 font-outfit pt-2">Welcome Back</h2>
          <p className="text-xs text-slate-500">Log in to manage your property listings, visit requests, or saved rentals.</p>
        </div>

        {/* Quick Demo Login Preset Buttons */}
        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
          <div className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider flex items-center justify-between">
            <span>Quick 1-Click Demo Login</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <button
              onClick={() => handleQuickDemo('RENTER', 'renter@demo.com')}
              className="px-2 py-2 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-xl text-[11px] font-bold text-slate-800 flex flex-col items-center gap-1 transition-all"
            >
              <UserCheck className="w-4 h-4 text-blue-600" />
              <span>Renter</span>
            </button>

            <button
              onClick={() => handleQuickDemo('OWNER', 'owner@demo.com')}
              className="px-2 py-2 bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl text-[11px] font-bold text-slate-800 flex flex-col items-center gap-1 transition-all"
            >
              <Building className="w-4 h-4 text-teal-600" />
              <span>Owner</span>
            </button>

            <button
              onClick={() => handleQuickDemo('ADMIN', 'admin@demo.com')}
              className="px-2 py-2 bg-white hover:bg-purple-50 border border-slate-200 hover:border-purple-300 rounded-xl text-[11px] font-bold text-slate-800 flex flex-col items-center gap-1 transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-purple-600" />
              <span>Admin Desk</span>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs font-semibold text-slate-700">
          <div>
            <label className="block mb-1 text-slate-600">Email or Mobile Number</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. renter@demo.com"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1 text-slate-600">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-500/25 flex items-center justify-center gap-2 transition-all"
          >
            <LogIn className="w-4 h-4" />
            Sign In
          </button>
        </form>

        {/* Signup Redirect */}
        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          Don't have an account?{' '}
          <Link href="/auth/signup" className="font-bold text-blue-600 hover:underline">
            Create Account
          </Link>
        </div>

      </div>
    </div>
  );
}
