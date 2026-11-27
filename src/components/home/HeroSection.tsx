'use client';

import React from 'react';
import Link from 'next/link';
import { SearchBar } from './SearchBar';
import { ShieldCheck, Sparkles, Home, CheckCircle, ArrowRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-8 pb-16 lg:pt-12 lg:pb-24 overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-br from-blue-500/10 via-teal-400/5 to-transparent blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Top Tagline Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs sm:text-sm font-semibold mb-6 shadow-sm animate-fade-in">
          <Sparkles className="w-4 h-4 text-blue-600 animate-spin-slow" />
          <span>India's #1 Direct Owner Rental Marketplace</span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-blue-400" />
          <span className="hidden sm:inline-block text-blue-600 font-normal">0% Broker Fee</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto font-outfit">
          Find your next <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 bg-clip-text text-transparent">verified rental home</span> without brokers.
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Discover handpicked rooms, 1/2/3BHK flats, PGs, and independent villas across Bengaluru, Mumbai, Gurgaon, Pune, and Hyderabad with direct owner booking & instant visit scheduling.
        </p>

        {/* Trust Badges */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-700">
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-600" /> Verified Property Owners
          </div>
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <CheckCircle className="w-4 h-4 text-blue-600" /> Instant Visit Scheduling
          </div>
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <Home className="w-4 h-4 text-teal-600" /> Direct Owner Contract
          </div>
        </div>

        {/* Interactive Search Bar Component */}
        <div className="mt-10">
          <SearchBar />
        </div>

      </div>
    </section>
  );
};
