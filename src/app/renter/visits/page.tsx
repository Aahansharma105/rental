'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Calendar, MapPin, Phone, Mail, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function RenterVisitsPage() {
  const { currentUser, visitRequests } = useApp();
  const myRenterId = currentUser?.id || 'user-renter-1';
  const myVisits = visitRequests.filter(v => v.renterId === myRenterId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900 font-outfit flex items-center gap-2">
          <Calendar className="w-6 h-6 text-blue-600" /> My Scheduled Property Visits
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Track the status of your requested property visits with property owners.
        </p>
      </div>

      {myVisits.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-3">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No scheduled visits yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Browse rental listings and click "Schedule a Visit" to meet the owner.
          </p>
          <Link href="/search" className="inline-block px-5 py-2 bg-blue-600 text-white font-bold rounded-full text-xs">
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myVisits.map((visit) => (
            <div key={visit.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              
              <div className="flex items-center gap-4">
                <img src={visit.propertyImage} alt={visit.propertyTitle} className="w-20 h-20 rounded-2xl object-cover" />
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                    Visit Request #{visit.id.slice(-4)}
                  </span>
                  <Link href={`/properties/${visit.propertyId}`} className="block text-sm font-bold text-slate-900 hover:text-blue-600">
                    {visit.propertyTitle}
                  </Link>
                  <div className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {visit.location}
                  </div>
                  <div className="text-xs font-semibold text-slate-700">
                    📅 {visit.visitDate} at {visit.visitTime}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  visit.status === 'Approved' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                  visit.status === 'Rejected' ? 'bg-rose-100 text-rose-800 border border-rose-200' : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}>
                  Status: {visit.status}
                </span>

                {visit.status === 'Approved' && (
                  <p className="text-[11px] text-emerald-700 font-medium bg-emerald-50 px-3 py-1 rounded-xl">
                    Owner approved! Meet at the property on time.
                  </p>
                )}
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
