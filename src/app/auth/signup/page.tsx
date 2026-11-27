'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Home, User, Mail, Phone, Lock, UserPlus, Building, Home as HomeIcon } from 'lucide-react';
import { UserRole } from '@/types';

export default function SignupPage() {
  const router = useRouter();
  const { setCurrentUser, setUsers, users } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('RENTER');

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone: phone || '+91 98000 00000',
      role,
      verificationStatus: (role === 'OWNER' ? 'Pending' : 'Verified') as any,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
      createdAt: new Date().toISOString().split('T')[0],
    };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);

    if (role === 'OWNER') {
      router.push('/owner/dashboard');
    } else {
      router.push('/search');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-floating max-w-lg w-full space-y-6">
        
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
          <h2 className="text-xl font-bold text-slate-900 font-outfit pt-2">Create Account</h2>
          <p className="text-xs text-slate-500">Join thousands of verified renters & property owners across India.</p>
        </div>

        {/* Role Selection Tabs */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider text-center">
            Select Your Role
          </label>
          <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-100 rounded-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => setRole('RENTER')}
              className={`p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                role === 'RENTER'
                  ? 'bg-white text-blue-600 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <HomeIcon className="w-4 h-4" />
              <span>I am a Renter</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('OWNER')}
              className={`p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                role === 'OWNER'
                  ? 'bg-white text-teal-600 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building className="w-4 h-4" />
              <span>I am a Property Owner</span>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSignupSubmit} className="space-y-4 text-xs font-semibold text-slate-700">
          <div>
            <label className="block mb-1 text-slate-600">Full Name</label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Vikramaditya Singh"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1 text-slate-600">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. vikram@gmail.com"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1 text-slate-600">Mobile Number (India)</label>
            <div className="relative">
              <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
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
            <UserPlus className="w-4 h-4" />
            Complete Signup as {role}
          </button>
        </form>

        {/* Login Link */}
        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          Already have an account?{' '}
          <Link href="/auth/login" className="font-bold text-blue-600 hover:underline">
            Log In Here
          </Link>
        </div>

      </div>
    </div>
  );
}
