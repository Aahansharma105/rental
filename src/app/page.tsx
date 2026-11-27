'use client';

import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { CategoryBar } from '@/components/home/CategoryBar';
import { FeaturedListings } from '@/components/home/FeaturedListings';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { CityGrid } from '@/components/home/CityGrid';
import Link from 'next/link';
import { ShieldCheck, PlusCircle, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-4">
      {/* Hero Banner */}
      <HeroSection />

      {/* Category Pills Bar */}
      <CategoryBar />

      {/* Featured Properties Grid */}
      <FeaturedListings />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* City Hubs */}
      <CityGrid />

      {/* Property Owner CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-8 sm:p-12 text-white shadow-2xl">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
              <ShieldCheck className="w-4 h-4 text-teal-400" /> For Landlords & Property Owners
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit leading-tight">
              Have a flat, room or PG to rent out?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              List your property in under 2 minutes. Connect with verified tenants, manage visit requests effortlessly, and enjoy zero platform listing commission fees.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/owner/add-property"
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-full shadow-lg shadow-blue-500/30 flex items-center gap-2 transition-all hover:scale-105"
              >
                <PlusCircle className="w-4 h-4" />
                List Property For Free
              </Link>
              <Link
                href="/owner/verification"
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm rounded-full flex items-center gap-2 transition-all"
              >
                <span>Get Verification Badge</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Decorative Circle */}
          <div className="absolute top-1/2 right-[-5%] -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-br from-blue-500/20 to-teal-400/10 blur-3xl pointer-events-none" />
        </div>
      </section>
    </div>
  );
}
