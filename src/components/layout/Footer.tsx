import React from 'react';
import Link from 'next/link';
import { Home, ShieldCheck, MapPin, Phone, Mail, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                <Home className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-outfit">
                Urban<span className="text-blue-500">Nest</span> India
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              India's premier Airbnb-inspired rental marketplace connecting verified owners and genuine renters directly. Zero broker interference, transparent visit schedules, and instant reservations.
            </p>

            <div className="pt-2 flex items-center gap-4 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Verified Owners
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-blue-400" /> Pan-India Cities
              </span>
            </div>
          </div>

          {/* Top Indian Cities */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-outfit">
              Top Cities
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/search?city=Bengaluru" className="hover:text-blue-400 transition-colors">Bengaluru</Link></li>
              <li><Link href="/search?city=Mumbai" className="hover:text-blue-400 transition-colors">Mumbai</Link></li>
              <li><Link href="/search?city=Delhi+NCR" className="hover:text-blue-400 transition-colors">Delhi - NCR</Link></li>
              <li><Link href="/search?city=Pune" className="hover:text-blue-400 transition-colors">Pune</Link></li>
              <li><Link href="/search?city=Hyderabad" className="hover:text-blue-400 transition-colors">Hyderabad</Link></li>
              <li><Link href="/search?city=Goa" className="hover:text-blue-400 transition-colors">Goa Workations</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-outfit">
              Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/search?type=Flat" className="hover:text-blue-400 transition-colors">Furnished Flats (1/2/3BHK)</Link></li>
              <li><Link href="/search?type=PG" className="hover:text-blue-400 transition-colors">Executive PGs & Co-living</Link></li>
              <li><Link href="/search?type=Room" className="hover:text-blue-400 transition-colors">Private Single Rooms</Link></li>
              <li><Link href="/search?type=House" className="hover:text-blue-400 transition-colors">Independent Villas & Houses</Link></li>
              <li><Link href="/search?type=Hostel" className="hover:text-blue-400 transition-colors">Student Hostels</Link></li>
              <li><Link href="/search?type=Shop" className="hover:text-blue-400 transition-colors">Commercial Shops</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-outfit">
              For Owners & Renters
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/owner/add-property" className="hover:text-blue-400 transition-colors text-blue-400 font-semibold">List Your Property Free</Link></li>
              <li><Link href="/owner/verification" className="hover:text-blue-400 transition-colors">Get Verified Badge</Link></li>
              <li><Link href="/renter/visits" className="hover:text-blue-400 transition-colors">Schedule Visit</Link></li>
              <li><Link href="/auth/login" className="hover:text-blue-400 transition-colors">Owner & Renter Login</Link></li>
              <li><Link href="/admin/dashboard" className="hover:text-blue-400 transition-colors">Admin Desk</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} UrbanNest Rental Marketplace India. Inspired by Airbnb. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Security & Badges</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
