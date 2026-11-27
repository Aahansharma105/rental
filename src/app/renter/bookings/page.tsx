'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Sparkles, MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function RenterBookingsPage() {
  const { currentUser, bookings } = useApp();
  const myRenterId = currentUser?.id || 'user-renter-1';
  const myBookings = bookings.filter(b => b.renterId === myRenterId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900 font-outfit flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-teal-600" /> My Reserved Bookings
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review confirmed rental move-ins and reservation breakdowns.
        </p>
      </div>

      {myBookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-3">
          <Sparkles className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No active bookings</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Pick a room or flat to reserve directly online.
          </p>
          <Link href="/search" className="inline-block px-5 py-2 bg-blue-600 text-white font-bold rounded-full text-xs">
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myBookings.map((book) => (
            <div key={book.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <img src={book.propertyImage} alt={book.propertyTitle} className="w-16 h-16 rounded-2xl object-cover" />
                  <div>
                    <h3 className="text-base font-bold text-slate-900 font-outfit">{book.propertyTitle}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> {book.location}
                    </p>
                  </div>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  book.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}>
                  Status: {book.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block font-medium">Target Move-in Date</span>
                  <span className="font-bold text-slate-900">{book.moveInDate}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block font-medium">Monthly Rent</span>
                  <span className="font-bold text-slate-900">₹{book.rentPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block font-medium">Security Deposit</span>
                  <span className="font-bold text-slate-900">₹{book.securityDeposit.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
