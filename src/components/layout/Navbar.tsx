'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Home, Search, Heart, Calendar, Briefcase, PlusCircle, 
  ShieldCheck, Bell, User, LogOut, ChevronDown, CheckCircle2,
  Building, Sparkles, SlidersHorizontal
} from 'lucide-react';
import { UserRole } from '@/types';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, switchUserRole, logout, notifications, markNotificationRead, clearAllNotifications } = useApp();
  
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const myNotifications = currentUser 
    ? notifications.filter(n => n.userId === currentUser.id)
    : [];
  const unreadCount = myNotifications.filter(n => !n.read).length;

  const roles: { role: UserRole; label: string; desc: string; icon: any }[] = [
    { role: 'RENTER', label: 'Renter Mode', desc: 'Browse, visit & reserve rooms/flats', icon: Home },
    { role: 'OWNER', label: 'Owner Mode', desc: 'List & manage properties, visits & bookings', icon: Building },
    { role: 'ADMIN', label: 'Admin Mode', desc: 'Verify owners & oversee system', icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-teal-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Home className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 bg-clip-text text-transparent font-outfit">
                Urban<span className="text-blue-600">Nest</span>
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 rounded-full">
                India
              </span>
            </div>
          </Link>

          {/* Navigation Links based on Active Role */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/80">
            <Link 
              href="/" 
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                pathname === '/' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              Explore
            </Link>

            <Link 
              href="/search" 
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-1.5 ${
                pathname === '/search' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              Search
            </Link>

            {currentUser?.role === 'RENTER' && (
              <>
                <Link 
                  href="/renter/wishlist" 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-1.5 ${
                    pathname === '/renter/wishlist' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Heart className="w-3.5 h-3.5" />
                  Wishlist
                </Link>
                <Link 
                  href="/renter/visits" 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    pathname === '/renter/visits' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  My Visits
                </Link>
                <Link 
                  href="/renter/bookings" 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    pathname === '/renter/bookings' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  My Bookings
                </Link>
              </>
            )}

            {currentUser?.role === 'OWNER' && (
              <>
                <Link 
                  href="/owner/dashboard" 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    pathname === '/owner/dashboard' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  Dashboard
                </Link>
                <Link 
                  href="/owner/listings" 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    pathname === '/owner/listings' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  My Properties
                </Link>
                <Link 
                  href="/owner/add-property" 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-1.5 text-blue-600 ${
                    pathname === '/owner/add-property' 
                      ? 'bg-blue-600 text-white shadow-sm' 
                      : 'hover:bg-blue-50'
                  }`}
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  Add Property
                </Link>
              </>
            )}

            {currentUser?.role === 'ADMIN' && (
              <>
                <Link 
                  href="/admin/dashboard" 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    pathname === '/admin/dashboard' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  Admin Panel
                </Link>
                <Link 
                  href="/admin/verifications" 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    pathname === '/admin/verifications' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  Verifications
                </Link>
              </>
            )}
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center gap-3">
            
            {/* Quick Role Switcher Pill */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowRoleMenu(!showRoleMenu);
                  setShowUserMenu(false);
                  setShowNotifMenu(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:border-slate-300 transition-all text-xs font-semibold text-slate-700 shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="capitalize">{currentUser?.role || 'Switch Role'}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-50 animate-fade-in">
                  <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Select Platform Role
                  </div>
                  <div className="space-y-1">
                    {roles.map((r) => {
                      const Icon = r.icon;
                      const isSelected = currentUser?.role === r.role;
                      return (
                        <button
                          key={r.role}
                          onClick={() => {
                            switchUserRole(r.role);
                            setShowRoleMenu(false);
                            if (r.role === 'OWNER') router.push('/owner/dashboard');
                            else if (r.role === 'ADMIN') router.push('/admin/dashboard');
                            else router.push('/search');
                          }}
                          className={`w-full text-left p-2.5 rounded-xl flex items-start gap-3 transition-colors ${
                            isSelected ? 'bg-blue-50/80 border border-blue-200' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className={`p-2 rounded-lg ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                              {r.label}
                              {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />}
                            </div>
                            <div className="text-[11px] text-slate-500 leading-snug mt-0.5">{r.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Notification Bell */}
            {currentUser && (
              <div className="relative">
                <button
                  onClick={() => {
                    setShowNotifMenu(!showNotifMenu);
                    setShowUserMenu(false);
                    setShowRoleMenu(false);
                  }}
                  className="relative p-2.5 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifMenu && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 z-50 animate-fade-in">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h4 className="text-sm font-bold text-slate-900">Notifications</h4>
                      {myNotifications.length > 0 && (
                        <button
                          onClick={clearAllNotifications}
                          className="text-xs text-blue-600 font-medium hover:underline"
                        >
                          Clear all
                        </button>
                      )}
                    </div>

                    <div className="max-h-72 overflow-y-auto mt-2 space-y-2">
                      {myNotifications.length === 0 ? (
                        <div className="text-center py-6 text-slate-400 text-xs">
                          No notifications yet
                        </div>
                      ) : (
                        myNotifications.map((n) => (
                          <div
                            key={n.id}
                            onClick={() => markNotificationRead(n.id)}
                            className={`p-3 rounded-xl cursor-pointer text-left transition-colors ${
                              n.read ? 'bg-slate-50 opacity-80' : 'bg-blue-50/50 border-l-4 border-blue-600'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                              <span>{n.title}</span>
                              <span className="text-[10px] text-slate-400">{n.createdAt.split(' ')[0]}</span>
                            </div>
                            <p className="text-xs text-slate-600 mt-1 leading-snug">{n.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* User Profile / Auth Button */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => {
                    setShowUserMenu(!showUserMenu);
                    setShowRoleMenu(false);
                    setShowNotifMenu(false);
                  }}
                  className="flex items-center gap-2 p-1.5 pl-2.5 rounded-full border border-slate-200 bg-white hover:shadow-md transition-all"
                >
                  <span className="text-xs font-bold text-slate-800 hidden sm:inline-block">
                    {currentUser.name}
                  </span>
                  <img
                    src={currentUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-full object-cover border border-slate-200"
                  />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-50 animate-fade-in">
                    <div className="p-3 border-b border-slate-100">
                      <div className="text-xs font-bold text-slate-900">{currentUser.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">{currentUser.email}</div>
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        {currentUser.verificationStatus}
                      </div>
                    </div>

                    <div className="py-1">
                      {currentUser.role === 'OWNER' && (
                        <>
                          <Link 
                            href="/owner/dashboard"
                            onClick={() => setShowUserMenu(false)}
                            className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2"
                          >
                            <Building className="w-4 h-4 text-slate-400" />
                            Owner Dashboard
                          </Link>
                          <Link 
                            href="/owner/verification"
                            onClick={() => setShowUserMenu(false)}
                            className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2"
                          >
                            <ShieldCheck className="w-4 h-4 text-blue-600" />
                            Get Verified Badge
                          </Link>
                        </>
                      )}

                      {currentUser.role === 'RENTER' && (
                        <>
                          <Link 
                            href="/renter/dashboard"
                            onClick={() => setShowUserMenu(false)}
                            className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2"
                          >
                            <Home className="w-4 h-4 text-slate-400" />
                            Renter Feed & Visits
                          </Link>
                        </>
                      )}

                      <button
                        onClick={() => {
                          logout();
                          setShowUserMenu(false);
                          router.push('/auth/login');
                        }}
                        className="w-full text-left px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-2 mt-1"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/auth/login"
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900"
                >
                  Log In
                </Link>
                <Link
                  href="/auth/signup"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-full transition-all shadow-md shadow-blue-500/20"
                >
                  Sign Up
                </Link>
              </div>
            )}

          </div>

        </div>
      </div>
    </header>
  );
};
