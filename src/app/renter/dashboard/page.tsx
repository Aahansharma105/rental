'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from '@/components/home/PropertyCard';
import { Home, Heart, Calendar, Sparkles, Clock, CheckCircle2 } from 'lucide-react';

export default function RenterDashboardPage() {
  const { currentUser, properties, wishlist, visitRequests, bookings } = useApp();

  const myRenterId = currentUser?.id || 'user-renter-1';
  const myVisits = visitRequests.filter(v => v.renterId === myRenterId);
  const myBookings = bookings.filter(b => b.renterId === myRenterId);
  const wishlistedProperties = properties.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
            <Home className="w-4 h-4" /> Renter Hub
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
            Hello, {currentUser?.name || 'Renter'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track your scheduled visits, saved wishlist, and confirmed rental bookings.
          </p>
        </div>

        <Link
          href="/search"
          className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full shadow-md flex items-center gap-2 self-start sm:self-auto"
        >
          Explore More Rentals
        </Link>
      </div>

      {/* Renter KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        <Link href="/renter/visits" className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2 hover:border-blue-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Scheduled Visits</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">
            {myVisits.length}
          </div>
          <div className="text-[11px] text-blue-600 font-medium">
            {myVisits.filter(v => v.status === 'Approved').length} Approved by Owners
          </div>
        </Link>

        <Link href="/renter/bookings" className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2 hover:border-teal-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Active Reservations</span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">
            {myBookings.length}
          </div>
          <div className="text-[11px] text-teal-600 font-medium">
            {myBookings.filter(b => b.status === 'Confirmed').length} Confirmed Move-ins
          </div>
        </Link>

        <Link href="/renter/wishlist" className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2 hover:border-rose-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Saved Wishlist</span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Heart className="w-4 h-4 fill-rose-600" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">
            {wishlist.length}
          </div>
          <div className="text-[11px] text-rose-600 font-medium">
            Saved favorite properties
          </div>
        </Link>

      </div>

      {/* Visit Schedule Tracker & Recent Bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Visit Requests Tracker */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900 font-outfit flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" /> My Scheduled Visits
            </h3>
            <Link href="/renter/visits" className="text-xs font-bold text-blue-600 hover:underline">
              View Tracker
            </Link>
          </div>

          {myVisits.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              No property visits requested yet. Browse listings to book visits!
            </div>
          ) : (
            <div className="space-y-3">
              {myVisits.map((visit) => (
                <div key={visit.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={visit.propertyImage} alt={visit.propertyTitle} className="w-14 h-14 rounded-xl object-cover" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{visit.propertyTitle}</h4>
                      <p className="text-[11px] text-slate-500">📅 {visit.visitDate} at {visit.visitTime}</p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    visit.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                    visit.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {visit.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Confirmed Bookings */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900 font-outfit flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-600" /> My Reserved Bookings
            </h3>
            <Link href="/renter/bookings" className="text-xs font-bold text-blue-600 hover:underline">
              View All
            </Link>
          </div>

          {myBookings.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              No active reservations. Pick a flat or room to reserve online.
            </div>
          ) : (
            <div className="space-y-3">
              {myBookings.map((book) => (
                <div key={book.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={book.propertyImage} alt={book.propertyTitle} className="w-14 h-14 rounded-xl object-cover" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{book.propertyTitle}</h4>
                      <p className="text-[11px] text-slate-500">Move-in Date: {book.moveInDate}</p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    book.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {book.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Wishlist Grid */}
      {wishlistedProperties.length > 0 && (
        <div className="space-y-4 pt-4">
          <h3 className="text-lg font-bold text-slate-900 font-outfit">Your Wishlist Saved Rentals</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistedProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
