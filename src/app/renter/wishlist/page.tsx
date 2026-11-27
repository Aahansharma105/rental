'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from '@/components/home/PropertyCard';
import { Heart, Search } from 'lucide-react';

export default function WishlistPage() {
  const { properties, wishlist } = useApp();
  const wishlistedProperties = properties.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 font-outfit flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-600 fill-rose-600" /> Saved Wishlist Properties
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Properties you've bookmarked for easy comparison and visit scheduling.
          </p>
        </div>
        <span className="px-3 py-1 bg-rose-50 text-rose-700 text-xs font-bold rounded-full border border-rose-200">
          {wishlistedProperties.length} Saved
        </span>
      </div>

      {wishlistedProperties.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-3">
          <Heart className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">Your wishlist is empty</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Click the heart icon on any property card to save rooms or flats here.
          </p>
          <Link href="/search" className="inline-block px-5 py-2 bg-blue-600 text-white font-bold rounded-full text-xs">
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistedProperties.map((prop) => (
            <PropertyCard key={prop.id} property={prop} />
          ))}
        </div>
      )}

    </div>
  );
}
