'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Sparkles, MapPin } from 'lucide-react';

export default function OwnerBookingsPage() {
  const { currentUser, bookings, updateBookingStatus } = useApp();
  const myOwnerId = currentUser?.id || 'user-owner-1';
  const myBookings = bookings.filter(b => b.ownerId === myOwnerId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900 font-outfit flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-teal-600" /> Renter Reservation Bookings
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Accept or manage room and flat move-in reservations.
        </p>
      </div>

      {myBookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm text-xs text-slate-400">
          No booking requests received yet.
        </div>
      ) : (
        <div className="space-y-4">
          {myBookings.map((book) => (
            <div key={book.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img src={book.propertyImage} alt={book.propertyTitle} className="w-16 h-16 rounded-2xl object-cover" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 font-outfit">{book.propertyTitle}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Tenant: {book.renterName} ({book.renterEmail})</p>
                  <p className="text-xs font-semibold text-slate-700 mt-1">Move-in Date: {book.moveInDate}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  book.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {book.status}
                </span>

                {book.status === 'Pending' && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateBookingStatus(book.id, 'Confirmed')}
                      className="px-3.5 py-1.5 bg-blue-600 text-white font-bold rounded-xl text-xs"
                    >
                      Confirm Move-in
                    </button>
                    <button
                      onClick={() => updateBookingStatus(book.id, 'Cancelled')}
                      className="px-3.5 py-1.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs"
                    >
                      Decline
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
