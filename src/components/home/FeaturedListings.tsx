'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PropertyCard } from './PropertyCard';
import { useApp } from '@/context/AppContext';
import { Sparkles, ArrowRight } from 'lucide-react';

export const FeaturedListings: React.FC = () => {
  const { properties } = useApp();
  const [activeTab, setActiveTab] = useState<'ALL' | 'VERIFIED' | 'FLATS' | 'PGS'>('ALL');

  const filteredProperties = properties.filter(p => {
    if (activeTab === 'VERIFIED') return p.verified;
    if (activeTab === 'FLATS') return p.type === 'Flat' || p.type === 'Apartment';
    if (activeTab === 'PGS') return p.type === 'PG' || p.type === 'Room';
    return true;
  });

  return (
    <section className="py-12 bg-slate-50/50 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" /> Handpicked Rentals
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
              Featured Properties Across India
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Direct owner listings with zero brokerage and verified documentation
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: 'ALL', label: 'All Featured' },
              { id: 'VERIFIED', label: 'Verified Owners' },
              { id: 'FLATS', label: 'Flats & Apartments' },
              { id: 'PGS', label: 'PGs & Rooms' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Property Grid */}
        {filteredProperties.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <p className="text-slate-500 font-medium">No properties found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProperties.slice(0, 8).map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="mt-10 text-center">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-full transition-all shadow-md hover:scale-105"
          >
            <span>Explore All {properties.length} Listings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
