'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Calendar, CheckCircle, XCircle } from 'lucide-react';

export default function OwnerVisitsPage() {
  const { currentUser, visitRequests, updateVisitStatus } = useApp();
  const myOwnerId = currentUser?.id || 'user-owner-1';
  const myVisits = visitRequests.filter(v => v.ownerId === myOwnerId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900 font-outfit flex items-center gap-2">
          <Calendar className="w-6 h-6 text-blue-600" /> Incoming Renter Visit Requests
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review visit requests from prospective tenants and manage appointments.
        </p>
      </div>

      {myVisits.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm text-xs text-slate-400">
          No visit requests received yet.
        </div>
      ) : (
        <div className="space-y-4">
          {myVisits.map((visit) => (
            <div key={visit.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img src={visit.propertyImage} alt={visit.propertyTitle} className="w-16 h-16 rounded-2xl object-cover" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 font-outfit">{visit.propertyTitle}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Renter: {visit.renterName} ({visit.renterPhone})</p>
                  <p className="text-xs font-semibold text-slate-700 mt-1">📅 {visit.visitDate} at {visit.visitTime}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  visit.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                  visit.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {visit.status}
                </span>

                {visit.status === 'Pending' && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateVisitStatus(visit.id, 'Approved')}
                      className="px-3.5 py-1.5 bg-emerald-600 text-white font-bold rounded-xl text-xs"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => updateVisitStatus(visit.id, 'Rejected')}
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
