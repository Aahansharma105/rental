'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { PropertyCard } from '@/components/home/PropertyCard';
import { Building, PlusCircle, ToggleLeft, ToggleRight, Trash2, Eye } from 'lucide-react';

export default function OwnerListingsPage() {
  const { properties, currentUser, togglePropertyStatus, deleteProperty } = useApp();

  const myOwnerId = currentUser?.id || 'user-owner-1';
  const myProperties = properties.filter(p => p.ownerId === myOwnerId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 font-outfit">My Listed Properties</h1>
          <p className="text-xs text-slate-500 mt-1">Manage availability status, view inquiries, or add new listings.</p>
        </div>

        <Link
          href="/owner/add-property"
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full shadow-md flex items-center gap-1.5 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" /> Add Property
        </Link>
      </div>

      {myProperties.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-3">
          <Building className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No properties listed yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Add your first flat, room, or PG listing to start receiving tenant visit inquiries.
          </p>
          <Link href="/owner/add-property" className="inline-block px-5 py-2 bg-blue-600 text-white font-bold rounded-full text-xs">
            List Property Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myProperties.map((prop) => (
            <div key={prop.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between">
              <PropertyCard property={prop} />

              {/* Owner Control Actions Toolbar */}
              <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <button
                  onClick={() => togglePropertyStatus(prop.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all ${
                    prop.status === 'Available' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' 
                      : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                  }`}
                >
                  {prop.status === 'Available' ? <ToggleRight className="w-4 h-4 text-emerald-600" /> : <ToggleLeft className="w-4 h-4 text-rose-600" />}
                  <span>Status: {prop.status}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete "${prop.title}"?`)) {
                        deleteProperty(prop.id);
                      }
                    }}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                    title="Delete Listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
