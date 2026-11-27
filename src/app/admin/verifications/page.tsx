'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { ShieldCheck, CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function AdminVerificationsPage() {
  const { verifications, updateVerificationStatus } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900 font-outfit flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-purple-600" /> Owner Verification Requests
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review landlord identity submissions and assign verified badges.
        </p>
      </div>

      {verifications.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm text-xs text-slate-400">
          No verification submissions available.
        </div>
      ) : (
        <div className="space-y-4">
          {verifications.map((ver) => (
            <div key={ver.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-sm font-bold text-slate-900 font-outfit">{ver.ownerName}</div>
                <div className="text-xs text-slate-500">{ver.ownerEmail}</div>
                <div className="text-xs font-semibold text-slate-700 mt-2">
                  Aadhaar: {ver.aadhaarNo} • PAN: {ver.panNo}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  ver.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' :
                  ver.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  Status: {ver.status}
                </span>

                {ver.status === 'Pending' && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateVerificationStatus(ver.id, 'Verified')}
                      className="px-3.5 py-1.5 bg-emerald-600 text-white font-bold rounded-xl text-xs"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => updateVerificationStatus(ver.id, 'Rejected')}
                      className="px-3.5 py-1.5 bg-rose-50 text-rose-600 border border-rose-200 font-bold rounded-xl text-xs"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
