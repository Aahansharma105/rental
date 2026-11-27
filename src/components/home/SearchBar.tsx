'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Building2, IndianRupee, Users, Filter } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const SearchBar: React.FC = () => {
  const router = useRouter();
  const { searchQuery, setSearchQuery, selectedCity, setSelectedCity, selectedType, setSelectedType } = useApp();

  const [cityInput, setCityInput] = useState(selectedCity || '');
  const [typeInput, setTypeInput] = useState(selectedType || '');
  const [tenantSuitability, setTenantSuitability] = useState('');
  const [maxRent, setMaxRent] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedCity(cityInput);
    setSelectedType(typeInput);

    const params = new URLSearchParams();
    if (cityInput) params.set('city', cityInput);
    if (typeInput) params.set('type', typeInput);
    if (tenantSuitability) params.set('suitable', tenantSuitability);
    if (maxRent) params.set('maxPrice', maxRent);

    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form 
        onSubmit={handleSearchSubmit} 
        className="bg-white p-3 sm:p-4 rounded-3xl sm:rounded-full shadow-floating border border-slate-200/80 flex flex-col sm:flex-row items-center gap-3 transition-all hover:border-slate-300"
      >
        
        {/* City Filter */}
        <div className="w-full sm:w-1/4 px-4 py-2 flex items-center gap-3 border-b sm:border-b-0 sm:border-r border-slate-100 text-left">
          <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
          <div className="w-full">
            <label className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
              Location / City
            </label>
            <select
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
            >
              <option value="">Any City in India</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi NCR">Delhi - NCR</option>
              <option value="Pune">Pune</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Goa">Goa</option>
            </select>
          </div>
        </div>

        {/* Property Type Filter */}
        <div className="w-full sm:w-1/4 px-4 py-2 flex items-center gap-3 border-b sm:border-b-0 sm:border-r border-slate-100 text-left">
          <Building2 className="w-5 h-5 text-teal-600 shrink-0" />
          <div className="w-full">
            <label className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
              Property Type
            </label>
            <select
              value={typeInput}
              onChange={(e) => setTypeInput(e.target.value)}
              className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
            >
              <option value="">All Types</option>
              <option value="Flat">Flat / Apartment</option>
              <option value="PG">PG / Co-living</option>
              <option value="Room">Private Room</option>
              <option value="House">Independent House</option>
              <option value="Hostel">Hostel</option>
              <option value="Shop">Shop / Office</option>
            </select>
          </div>
        </div>

        {/* Suitable For Filter */}
        <div className="w-full sm:w-1/4 px-4 py-2 flex items-center gap-3 border-b sm:border-b-0 sm:border-r border-slate-100 text-left">
          <Users className="w-5 h-5 text-indigo-600 shrink-0" />
          <div className="w-full">
            <label className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
              Suitable For
            </label>
            <select
              value={tenantSuitability}
              onChange={(e) => setTenantSuitability(e.target.value)}
              className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
            >
              <option value="">Anyone</option>
              <option value="Bachelor">Bachelors</option>
              <option value="Family">Family</option>
              <option value="Student">Students</option>
              <option value="Female">Female Tenants</option>
              <option value="Working Professional">Working Professionals</option>
            </select>
          </div>
        </div>

        {/* Search Submit Button */}
        <div className="w-full sm:w-auto p-1">
          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-full flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 transition-all hover:scale-[1.02]"
          >
            <Search className="w-4 h-4 stroke-[2.5]" />
            <span>Search</span>
          </button>
        </div>

      </form>
    </div>
  );
};
