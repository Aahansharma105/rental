'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from '@/components/home/PropertyCard';
import { 
  Search, SlidersHorizontal, MapPin, Building, IndianRupee, 
  ShieldCheck, X, Check, ArrowUpDown, Map, Grid, Filter, RotateCcw
} from 'lucide-react';
import { PropertyType, FurnishedStatus, SuitableFor } from '@/types';

function SearchContent() {
  const searchParams = useSearchParams();
  const { properties } = useApp();

  // Filter States initialized from URL params
  const [cityFilter, setCityFilter] = useState<string>(searchParams.get('city') || '');
  const [typeFilter, setTypeFilter] = useState<string>(searchParams.get('type') || '');
  const [suitableFilter, setSuitableFilter] = useState<string>(searchParams.get('suitable') || '');
  const [maxRent, setMaxRent] = useState<number>(
    searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : 150000
  );
  const [furnishedFilter, setFurnishedFilter] = useState<string>('');
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false);
  const [wifiOnly, setWifiOnly] = useState<boolean>(false);
  const [parkingOnly, setParkingOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'NEWEST' | 'PRICE_LOW' | 'PRICE_HIGH' | 'POPULAR'>('NEWEST');

  // Search input query text
  const [keyword, setKeyword] = useState<string>('');
  const [showMobileFilter, setShowMobileFilter] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'GRID' | 'MAP'>('GRID');

  // Active Map marker selection
  const [selectedMapProp, setSelectedMapProp] = useState<string | null>(null);

  // Filtering Logic
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      // Keyword
      if (keyword.trim()) {
        const q = keyword.toLowerCase();
        const matches = p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.fullAddress.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // City
      if (cityFilter && p.city.toLowerCase() !== cityFilter.toLowerCase()) {
        return false;
      }

      // Type
      if (typeFilter && p.type.toLowerCase() !== typeFilter.toLowerCase()) {
        return false;
      }

      // Suitable For
      if (suitableFilter && !p.suitableFor.some(s => s.toLowerCase() === suitableFilter.toLowerCase())) {
        return false;
      }

      // Max Rent
      if (p.rentPrice > maxRent) {
        return false;
      }

      // Furnishing
      if (furnishedFilter && p.furnishedStatus !== furnishedFilter) {
        return false;
      }

      // Verified Only
      if (verifiedOnly && !p.verified) {
        return false;
      }

      // Amenities
      if (wifiOnly && !p.wifi) return false;
      if (parkingOnly && !p.parking) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'PRICE_LOW') return a.rentPrice - b.rentPrice;
      if (sortBy === 'PRICE_HIGH') return b.rentPrice - a.rentPrice;
      if (sortBy === 'POPULAR') return b.viewsCount - a.viewsCount;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [properties, keyword, cityFilter, typeFilter, suitableFilter, maxRent, furnishedFilter, verifiedOnly, wifiOnly, parkingOnly, sortBy]);

  const resetFilters = () => {
    setCityFilter('');
    setTypeFilter('');
    setSuitableFilter('');
    setMaxRent(150000);
    setFurnishedFilter('');
    setVerifiedOnly(false);
    setWifiOnly(false);
    setParkingOnly(false);
    setKeyword('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Top Header & Search Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-sm border border-slate-200 mb-8 space-y-4">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
              Search Rental Properties
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Showing <span className="font-bold text-slate-900">{filteredProperties.length}</span> verified properties matching your criteria
            </p>
          </div>

          {/* Quick Controls */}
          <div className="flex items-center gap-2">
            
            {/* View Mode Toggle */}
            <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 text-xs font-bold">
              <button
                onClick={() => setViewMode('GRID')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all ${
                  viewMode === 'GRID' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600'
                }`}
              >
                <Grid className="w-3.5 h-3.5" /> Grid
              </button>
              <button
                onClick={() => setViewMode('MAP')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all ${
                  viewMode === 'MAP' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600'
                }`}
              >
                <Map className="w-3.5 h-3.5" /> Map View
              </button>
            </div>

            {/* Sort By Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-600 cursor-pointer shadow-xs"
              >
                <option value="NEWEST">Sort: Newest First</option>
                <option value="PRICE_LOW">Price: Low to High</option>
                <option value="PRICE_HIGH">Price: High to Low</option>
                <option value="POPULAR">Most Viewed</option>
              </select>
            </div>

            {/* Mobile Filter Drawer Button */}
            <button
              onClick={() => setShowMobileFilter(true)}
              className="lg:hidden p-2 bg-blue-50 text-blue-600 rounded-xl font-semibold border border-blue-200 text-xs flex items-center gap-1"
            >
              <Filter className="w-4 h-4" /> Filters
            </button>

          </div>
        </div>

        {/* Text Keyword Input */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search by locality, area, landmark, or apartment name (e.g. Indiranagar, Bandra, Cyber Hub)..."
            className="w-full pl-12 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
          />
          {keyword && (
            <button
              onClick={() => setKeyword('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>

      {/* Main Grid & Filters Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Filter Sidebar (Desktop) */}
        <div className="hidden lg:block space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6 sticky top-28">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-slate-900 font-outfit flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                Filters
              </h3>
              <button
                onClick={resetFilters}
                className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* City Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                City
              </label>
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-600"
              >
                <option value="">All Cities</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi NCR">Delhi NCR</option>
                <option value="Pune">Pune</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Goa">Goa</option>
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Property Type
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {['', 'Flat', 'PG', 'Room', 'House', 'Hostel', 'Shop'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTypeFilter(t)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border text-left transition-all ${
                      typeFilter === t
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {t === '' ? 'All Types' : t}
                  </button>
                ))}
              </div>
            </div>

            {/* Suitable For */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Suitable For
              </label>
              <select
                value={suitableFilter}
                onChange={(e) => setSuitableFilter(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-600"
              >
                <option value="">Any Tenant Type</option>
                <option value="Bachelor">Bachelors</option>
                <option value="Family">Families</option>
                <option value="Student">Students</option>
                <option value="Female">Female Tenants</option>
                <option value="Working Professional">Working Professionals</option>
              </select>
            </div>

            {/* Price Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
                <span>Max Monthly Rent</span>
                <span className="text-blue-600">₹{maxRent.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="5000"
                max="150000"
                step="5000"
                value={maxRent}
                onChange={(e) => setMaxRent(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-medium mt-1">
                <span>₹5,000</span>
                <span>₹150,000+</span>
              </div>
            </div>

            {/* Furnished Status */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Furnished Status
              </label>
              <select
                value={furnishedFilter}
                onChange={(e) => setFurnishedFilter(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-600"
              >
                <option value="">Any Furnishing</option>
                <option value="Fully-Furnished">Fully-Furnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>

            {/* Checkbox Toggles */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Verified Owners Only
              </label>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={wifiOnly}
                  onChange={(e) => setWifiOnly(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                High Speed Wi-Fi Included
              </label>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={parkingOnly}
                  onChange={(e) => setParkingOnly(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                Covered Car Parking
              </label>
            </div>

          </div>
        </div>

        {/* Property List Results Column */}
        <div className="lg:col-span-3">
          
          {viewMode === 'GRID' ? (
            filteredProperties.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-outfit">No properties match your filters</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try clearing some filters or searching for another city or locality.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-full shadow-md hover:bg-blue-700 transition-all"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )
          ) : (
            /* Interactive Map View Placeholder / Visual Map List */
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm min-h-[500px] flex flex-col md:flex-row gap-6">
              
              {/* Map Canvas Mock */}
              <div className="w-full md:w-2/3 bg-slate-900 rounded-2xl relative overflow-hidden min-h-[400px] flex items-center justify-center text-white">
                <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                
                {/* Map Pins */}
                {filteredProperties.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedMapProp(p.id)}
                    className={`absolute p-2 rounded-full font-bold text-xs shadow-lg transition-transform hover:scale-125 ${
                      selectedMapProp === p.id 
                        ? 'bg-blue-600 text-white z-20 scale-110 ring-4 ring-blue-300' 
                        : 'bg-white text-slate-900 z-10'
                    }`}
                    style={{
                      top: `${20 + (idx * 15) % 65}%`,
                      left: `${15 + (idx * 22) % 70}%`,
                    }}
                  >
                    ₹{(p.rentPrice / 1000).toFixed(0)}k
                  </button>
                ))}

                <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 text-slate-300 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  Interactive Map View (Click pins to inspect property)
                </div>
              </div>

              {/* Side Selected Card */}
              <div className="w-full md:w-1/3 space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Map Selected Listing
                </h4>
                {selectedMapProp ? (
                  (() => {
                    const sel = properties.find(p => p.id === selectedMapProp);
                    return sel ? <PropertyCard property={sel} /> : null;
                  })()
                ) : (
                  <div className="text-xs text-slate-500 p-6 rounded-2xl border border-slate-200 bg-slate-50 text-center">
                    Click any price pin on the map to preview listing details.
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

      </div>

      {/* Mobile Filter Drawer Modal */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-white h-full p-6 overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 font-outfit">Filter Properties</h3>
              <button
                onClick={() => setShowMobileFilter(false)}
                className="p-2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Form controls */}
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">City</label>
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="">All Cities</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi NCR">Delhi NCR</option>
                  <option value="Pune">Pune</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Goa">Goa</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Max Rent (₹)</label>
                <input
                  type="range"
                  min="5000"
                  max="150000"
                  step="5000"
                  value={maxRent}
                  onChange={(e) => setMaxRent(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
                <div className="text-right text-blue-600 font-bold">₹{maxRent.toLocaleString('en-IN')}</div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
              <button
                onClick={resetFilters}
                className="w-1/2 py-3 bg-slate-100 text-slate-700 font-bold rounded-full"
              >
                Reset
              </button>
              <button
                onClick={() => setShowMobileFilter(false)}
                className="w-1/2 py-3 bg-blue-600 text-white font-bold rounded-full shadow-md"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading search engine...</div>}>
      <SearchContent />
    </Suspense>
  );
}
