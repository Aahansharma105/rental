'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Building, Calendar, Sparkles, PlusCircle, ShieldCheck, 
  Eye, IndianRupee, Users, CheckCircle, Clock, XCircle, ArrowUpRight 
} from 'lucide-react';

export default function OwnerDashboardPage() {
  const { currentUser, properties, visitRequests, bookings, updateVisitStatus, updateBookingStatus } = useApp();

  // Filter for owner items
  const myOwnerId = currentUser?.id || 'user-owner-1';
  const myProperties = properties.filter(p => p.ownerId === myOwnerId);
  const myVisits = visitRequests.filter(v => v.ownerId === myOwnerId);
  const myBookings = bookings.filter(b => b.ownerId === myOwnerId);

  // Stats
  const totalViews = myProperties.reduce((acc, p) => acc + p.viewsCount, 0);
  const totalMonthlyIncome = myProperties
    .filter(p => p.status === 'Rented')
    .reduce((acc, p) => acc + p.rentPrice, 0);

  const pendingVisitsCount = myVisits.filter(v => v.status === 'Pending').length;
  const activeBookingsCount = myBookings.filter(b => b.status === 'Confirmed').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase tracking-wider mb-1">
            <Building className="w-4 h-4" /> Owner Portal
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
            Welcome, {currentUser?.name || 'Landlord'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage your properties, review renter visit requests, and track monthly earnings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/owner/add-property"
            className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full shadow-md shadow-blue-500/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <PlusCircle className="w-4 h-4" />
            Add New Property
          </Link>
        </div>
      </div>

      {/* Owner Verification Alert Banner if Not Verified */}
      {currentUser?.verificationStatus !== 'Verified' && (
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-amber-900">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-amber-600 shrink-0" />
            <div>
              <h4 className="text-sm font-bold font-outfit">Get Verified Owner Badge</h4>
              <p className="text-xs text-amber-700 mt-0.5">
                Upload your Aadhaar/PAN card proof to get 3x higher visit inquiries and a trust badge on all your listings.
              </p>
            </div>
          </div>
          <Link
            href="/owner/verification"
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-full shadow-xs whitespace-nowrap self-start sm:self-auto"
          >
            Submit Documents
          </Link>
        </div>
      )}

      {/* Key Metric KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Listed Properties</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Building className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">
            {myProperties.length}
          </div>
          <div className="text-[11px] text-slate-400 font-medium">
            {myProperties.filter(p => p.status === 'Available').length} Available • {myProperties.filter(p => p.status === 'Rented').length} Rented
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Pending Visits</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">
            {pendingVisitsCount}
          </div>
          <div className="text-[11px] text-amber-600 font-medium">
            Requires your approval
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Confirmed Bookings</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">
            {activeBookingsCount}
          </div>
          <div className="text-[11px] text-slate-400 font-medium">
            Active tenant agreements
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Views</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">
            {totalViews.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 font-medium">
            Across all your listings
          </div>
        </div>

      </div>

      {/* Main Grid: Visit Requests & Bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Visit Requests Panel */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900 font-outfit flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" /> Recent Visit Requests
            </h3>
            <Link href="/owner/visits" className="text-xs font-bold text-blue-600 hover:underline">
              View All ({myVisits.length})
            </Link>
          </div>

          {myVisits.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs font-medium">
              No visit requests received yet.
            </div>
          ) : (
            <div className="space-y-3">
              {myVisits.slice(0, 4).map((visit) => (
                <div key={visit.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{visit.propertyTitle}</h4>
                      <p className="text-[11px] text-slate-500">Renter: {visit.renterName} ({visit.renterPhone})</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      visit.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                      visit.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {visit.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
                    <span>📅 {visit.visitDate} at {visit.visitTime}</span>
                  </div>

                  {visit.status === 'Pending' && (
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60">
                      <button
                        onClick={() => updateVisitStatus(visit.id, 'Approved')}
                        className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 transition-colors"
                      >
                        Approve Visit
                      </button>
                      <button
                        onClick={() => updateVisitStatus(visit.id, 'Rejected')}
                        className="px-3 py-1.5 bg-rose-50 text-rose-600 border border-rose-200 rounded-lg text-xs font-bold hover:bg-rose-100 transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bookings Panel */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900 font-outfit flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-600" /> Property Bookings
            </h3>
            <Link href="/owner/bookings" className="text-xs font-bold text-blue-600 hover:underline">
              View All ({myBookings.length})
            </Link>
          </div>

          {myBookings.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs font-medium">
              No booking reservations yet.
            </div>
          ) : (
            <div className="space-y-3">
              {myBookings.slice(0, 4).map((book) => (
                <div key={book.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{book.propertyTitle}</h4>
                      <p className="text-[11px] text-slate-500">Tenant: {book.renterName}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      book.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {book.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
                    <span>Move-in: {book.moveInDate}</span>
                    <span className="font-bold text-slate-900">₹{book.rentPrice.toLocaleString('en-IN')}/mo</span>
                  </div>

                  {book.status === 'Pending' && (
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60">
                      <button
                        onClick={() => updateBookingStatus(book.id, 'Confirmed')}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors"
                      >
                        Confirm Booking
                      </button>
                      <button
                        onClick={() => updateBookingStatus(book.id, 'Cancelled')}
                        className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-200"
                      >
                        Decline
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
