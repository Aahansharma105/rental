'use client';

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  Building, Home, Hotel, BedDouble, Key, Store, 
  Sparkles, Layers 
} from 'lucide-react';

const CATEGORIES = [
  { id: '', name: 'All Properties', icon: Layers },
  { id: 'Flat', name: 'Flats & Apartments', icon: Building },
  { id: 'PG', name: 'PG & Co-living', icon: Hotel },
  { id: 'Room', name: 'Private Rooms', icon: BedDouble },
  { id: 'House', name: 'Villas & Houses', icon: Home },
  { id: 'Hostel', name: 'Student Hostels', icon: Key },
  { id: 'Shop', name: 'Shops & Offices', icon: Store },
];

export const CategoryBar: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeType = searchParams.get('type') || '';

  const handleCategorySelect = (typeId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (typeId) {
      params.set('type', typeId);
    } else {
      params.delete('type');
    }
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-2 border-b border-slate-200/60">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeType === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                isActive 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-teal-400' : 'text-slate-400'}`} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
