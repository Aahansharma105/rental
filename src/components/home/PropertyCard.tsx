'use client';

import React from 'react';
import Link from 'next/link';
import { Property } from '@/types';
import { useApp } from '@/context/AppContext';
import { 
  Heart, Star, MapPin, Bed, Bath, ShieldCheck, 
  Wifi, Car, Zap, Check
} from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const { wishlist, toggleWishlist, incrementViews } = useApp();
  const isWishlisted = wishlist.includes(property.id);

  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm property-card-hover flex flex-col h-full"
      onClick={() => incrementViews(property.id)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={property.images[0] || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=600'}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top Overlay Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5 pointer-events-auto">
            {property.verified && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-[10px] font-bold backdrop-blur-md shadow-sm">
                <ShieldCheck className="w-3 h-3" />
                Verified
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-semibold backdrop-blur-md">
              {property.type}
            </span>
          </div>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(property.id);
            }}
            className={`p-2 rounded-full backdrop-blur-md transition-transform hover:scale-110 pointer-events-auto ${
              isWishlisted ? 'bg-rose-50 text-rose-600' : 'bg-slate-900/40 text-white hover:bg-slate-900/60'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600' : ''}`} />
          </button>
        </div>

        {/* Status Overlay if Rented */}
        {property.status === 'Rented' && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center">
            <span className="px-4 py-1.5 rounded-full bg-rose-600 text-white text-xs font-bold uppercase tracking-wider">
              Rented Out
            </span>
          </div>
        )}
      </div>

      {/* Content Info */}
      <div className="p-4 flex flex-col justify-between flex-grow">
        
        <div>
          {/* Location & Rating */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
            <span className="flex items-center gap-1 truncate font-medium text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              {property.location}, {property.city}
            </span>

            {property.rating && (
              <span className="flex items-center gap-1 font-bold text-slate-800 shrink-0 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/60">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                {property.rating}
              </span>
            )}
          </div>

          {/* Title */}
          <Link href={`/properties/${property.id}`}>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors font-outfit">
              {property.title}
            </h3>
          </Link>

          {/* Specs Bar */}
          <div className="mt-2.5 py-2 px-3 rounded-xl bg-slate-50 flex items-center justify-between text-xs text-slate-600 font-medium">
            <span className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5 text-slate-400" />
              {property.rooms} {property.type === 'PG' || property.type === 'Room' ? 'Bed' : 'BHK'}
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1">
              <Bath className="w-3.5 h-3.5 text-slate-400" />
              {property.bathrooms} Bath
            </span>
            <span className="text-slate-300">•</span>
            <span>{property.furnishedStatus}</span>
          </div>

          {/* Suitable For Tags */}
          <div className="mt-2.5 flex flex-wrap gap-1">
            {property.suitableFor.slice(0, 3).map((tag, i) => (
              <span 
                key={i} 
                className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md"
              >
                {tag}
              </span>
            ))}
            {property.suitableFor.length > 3 && (
              <span className="text-[10px] font-semibold text-slate-400 px-1">
                +{property.suitableFor.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Pricing Footer */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="text-lg font-extrabold text-slate-900 font-outfit">
              ₹{property.rentPrice.toLocaleString('en-IN')}
              <span className="text-xs font-normal text-slate-500"> / mo</span>
            </div>
            <div className="text-[10px] font-medium text-slate-400">
              Deposit: ₹{property.securityDeposit.toLocaleString('en-IN')}
            </div>
          </div>

          <Link
            href={`/properties/${property.id}`}
            className="px-3.5 py-1.5 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-lg transition-colors"
          >
            View Details
          </Link>
        </div>

      </div>
    </div>
  );
};
