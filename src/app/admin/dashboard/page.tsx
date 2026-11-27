'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { ShieldCheck, Users, Building, Sparkles, CheckCircle2, Clock, Ban } from 'lucide-react';

export default function AdminDashboardPage() {
  const { users, properties, verifications, bookings, updateVerificationStatus } = useApp();

  const pendingVerifications = verifications.filter(v => v.status === 'Pending');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-purple-600 uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />   <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
              System Administration
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Verify owner identity documents, manage active listings, and block suspicious accounts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/verifications"
            className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-full shadow-sm"
          >
            Review Verifications ({pendingVerifications.length})
          </Link>
        </div>
      </div>

      {/* Admin KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Registered Users</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">{users.length}</div>
          <div className="text-[11px] text-slate-400 font-medium">Owners & Renters</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Listings</span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Building className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">{properties.length}</div>
          <div className="text-[11px] text-teal-600 font-medium">
            {properties.filter(p => p.verified).length} Verified Listings
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Pending Verifications</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">{pendingVerifications.length}</div>
          <div className="text-[11px] text-amber-600 font-medium">Requires approval</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Bookings</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">{bookings.length}</div>
          <div className="text-[11px] text-slate-400 font-medium">Platform Reservations</div>
        </div>

      </div>

      {/* Pending Owner Document Verification Review Queue */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900 font-outfit flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-purple-600" /> Pending Owner Document Verification Queue
          </h3>
        </div>

        {pendingVerifications.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs font-medium">
            No pending owner verification document requests.
          </div>
        ) : (
          <div className="space-y-4">
            {pendingVerifications.map((ver) => (
              <div key={ver.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 text-xs">
                  <div className="font-bold text-slate-900 text-sm">{ver.ownerName} ({ver.ownerEmail})</div>
                  <div className="text-slate-600 font-medium">
                    Aadhaar No: <span className="font-bold text-slate-800">{ver.aadhaarNo}</span> • PAN No: <span className="font-bold text-slate-800">{ver.panNo}</span>
                  </div>
                  <div className="text-[10px] text-slate-400">Submitted: {ver.submittedAt}</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateVerificationStatus(ver.id, 'Verified')}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                  >
                    Grant Verified Badge
                  </button>
                  <button
                    onClick={() => updateVerificationStatus(ver.id, 'Rejected')}
                    className="px-4 py-2 bg-rose-50 text-rose-600 border border-rose-200 rounded-xl text-xs font-bold hover:bg-rose-100 transition-colors"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
