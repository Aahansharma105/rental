'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, ArrowUpRight } from 'lucide-react';

const CITIES = [
  {
    name: 'Bengaluru',
    state: 'Karnataka',
    properties: '1,420+ Listings',
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&q=80&w=800',
    popular: 'Indiranagar, Koramangala, HSR Layout, Whitefield',
  },
  {
    name: 'Mumbai',
    state: 'Maharashtra',
    properties: '2,150+ Listings',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&q=80&w=800',
    popular: 'Bandra, Andheri, Powai, Juhu, South Mumbai',
  },
  {
    name: 'Delhi NCR',
    state: 'Delhi / Haryana',
    properties: '1,890+ Listings',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&q=80&w=800',
    popular: 'Gurgaon Sec 43, Noida Sec 62, Hauz Khas',
  },
  {
    name: 'Pune',
    state: 'Maharashtra',
    properties: '980+ Listings',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=800',
    popular: 'Koregaon Park, Viman Nagar, Baner, Hinjewadi',
  },
  {
    name: 'Hyderabad',
    state: 'Telangana',
    properties: '1,120+ Listings',
    image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&q=80&w=800',
    popular: 'Gachibowli, Hitech City, Madhapur, Jubilee Hills',
  },
  {
    name: 'Goa',
    state: 'Goa',
    properties: '450+ Workations',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=800',
    popular: 'Anjuna, Vagator, Panjim, Palolem, Calangute',
  },
];

export const CityGrid: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50/70 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Popular Rental Hubs
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2 font-outfit">
              Explore Homes in Top Indian Cities
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Find flats, rooms, and PGs near major IT parks, colleges, and business districts
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CITIES.map((city, idx) => (
            <Link
              key={idx}
              href={`/search?city=${encodeURIComponent(city.name)}`}
              className="group relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 shadow-sm hover:shadow-xl transition-all"
            >
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover opacity-85 group-hover:opacity-75 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              
              <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
                <div className="flex justify-end">
                  <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <div className="text-xs font-semibold text-teal-300 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {city.properties}
                  </div>
                  <h3 className="text-2xl font-extrabold font-outfit mt-0.5">{city.name}</h3>
                  <p className="text-[11px] text-slate-300 line-clamp-1 mt-1 font-medium">
                    {city.popular}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};
