'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Heart, Star, MapPin, Bed, Bath, ShieldCheck, Wifi, 
  Car, Zap, Droplets, Calendar, Check, Share2, Phone, 
  Mail, Building, Info, User, ArrowLeft, Clock, Sparkles, CheckCircle2
} from 'lucide-react';
import { PropertyCard } from '@/components/home/PropertyCard';

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { 
    properties, currentUser, wishlist, toggleWishlist, 
    createVisitRequest, createBooking 
  } = useApp();

  const property = properties.find(p => p.id === id);

  // Modals state
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [showBookModal, setShowBookModal] = useState(false);

  // Visit Form State
  const [visitDate, setVisitDate] = useState('2026-07-26');
  const [visitTime, setVisitTime] = useState('11:00 AM');
  const [visitNotes, setVisitNotes] = useState('');
  const [visitSubmitted, setVisitSubmitted] = useState(false);

  // Booking Form State
  const [moveInDate, setMoveInDate] = useState('2026-08-01');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  // Lightbox Modal
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 font-outfit">Property Not Found</h2>
        <p className="text-slate-500 text-sm mt-2">The property listing you are looking for does not exist or was removed.</p>
        <Link href="/search" className="inline-block mt-4 px-6 py-2.5 bg-blue-600 text-white font-bold rounded-full text-xs">
          Back to Search
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(property.id);
  const similarProps = properties.filter(p => p.id !== property.id && p.city === property.city).slice(0, 3);

  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault();
    createVisitRequest(property.id, visitDate, visitTime, visitNotes);
    setVisitSubmitted(true);
    setTimeout(() => {
      setVisitSubmitted(false);
      setShowVisitModal(false);
    }, 1800);
  };

  const handleReserveBooking = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking(property.id, moveInDate);
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
      setShowBookModal(false);
    }, 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Back Link & Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Listings
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
                alert('Property link copied to clipboard!');
              }
            }}
            className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-xs transition-transform hover:scale-105"
            title="Share Listing"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <button
            onClick={() => toggleWishlist(property.id)}
            className={`p-2.5 rounded-full border border-slate-200 shadow-xs transition-transform hover:scale-105 ${
              isWishlisted ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-white text-slate-600 hover:text-slate-900'
            }`}
            title="Save to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600' : ''}`} />
          </button>
        </div>
      </div>

      {/* Property Title & Location Bar */}
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-2">
          {property.verified && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Verified Owner Listing
            </span>
          )}
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200">
            {property.type}
          </span>
          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${
            property.status === 'Available' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'
          }`}>
            Status: {property.status}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-outfit">
          {property.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 mt-2 font-medium">
          <span className="flex items-center gap-1.5 text-blue-600">
            <MapPin className="w-4 h-4 shrink-0" />
            {property.fullAddress}
          </span>
          {property.rating && (
            <span className="flex items-center gap-1 font-bold text-slate-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              {property.rating} ({property.reviewsCount} reviews)
            </span>
          )}
        </div>
      </div>

      {/* Image Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 rounded-3xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100">
        {/* Main Cover Image */}
        <div 
          className="md:col-span-2 aspect-[4/3] md:aspect-auto cursor-pointer overflow-hidden relative group"
          onClick={() => setSelectedImg(property.images[0])}
        >
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Supporting Images */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          {property.images.slice(1, 5).map((imgUrl, i) => (
            <div
              key={i}
              className="aspect-[4/3] cursor-pointer overflow-hidden relative group bg-slate-200"
              onClick={() => setSelectedImg(imgUrl)}
            >
              <img
                src={imgUrl}
                alt={`${property.title} preview ${i+2}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Main Details & Booking Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Info Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Quick Specifications Pill Grid */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-3 bg-slate-50 rounded-2xl">
              <Bed className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-900">
                {property.rooms} {property.type === 'PG' || property.type === 'Room' ? 'Bed' : 'BHK Bedrooms'}
              </div>
              <div className="text-[10px] text-slate-400">Room Specs</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl">
              <Bath className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-900">{property.bathrooms} Bathrooms</div>
              <div className="text-[10px] text-slate-400">Attached / Common</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl">
              <Building className="w-5 h-5 text-teal-600 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-900">{property.furnishedStatus}</div>
              <div className="text-[10px] text-slate-400">Furnishing Type</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl">
              <User className="w-5 h-5 text-purple-600 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-900">{property.suitableFor.join(', ')}</div>
              <div className="text-[10px] text-slate-400">Suitable Tenants</div>
            </div>
          </div>

          {/* Property Description */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-lg font-bold text-slate-900 font-outfit">About this property</h3>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Amenities & Facilities */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-lg font-bold text-slate-900 font-outfit">Amenities & Features</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 text-xs font-semibold text-slate-800">
                <Wifi className={`w-5 h-5 ${property.wifi ? 'text-teal-600' : 'text-slate-300'}`} />
                <span>{property.wifi ? 'High-Speed Wi-Fi' : 'No Wi-Fi'}</span>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 text-xs font-semibold text-slate-800">
                <Car className={`w-5 h-5 ${property.parking ? 'text-blue-600' : 'text-slate-300'}`} />
                <span>{property.parking ? 'Covered Parking' : 'Street Parking'}</span>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 text-xs font-semibold text-slate-800">
                <Droplets className="w-5 h-5 text-blue-500" />
                <span>{property.waterSupply}</span>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 text-xs font-semibold text-slate-800">
                <Zap className={`w-5 h-5 ${property.electricityBackup ? 'text-amber-500' : 'text-slate-300'}`} />
                <span>{property.electricityBackup ? 'Power Backup Available' : 'Standard Electricity'}</span>
              </div>
            </div>
          </div>

          {/* Owner Identity Box */}
          <div className="bg-gradient-to-r from-slate-900 to-blue-950 p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xl text-white border-2 border-white/20">
                {property.ownerName.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-base font-bold font-outfit">{property.ownerName}</h4>
                  {property.verified && (
                    <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/30 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" /> Verified Landlord
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-300 mt-1 flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-blue-400" /> {property.ownerPhone}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-teal-400" /> {property.ownerEmail}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowVisitModal(true)}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-full shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" /> Direct Owner Schedule
            </button>
          </div>

        </div>

        {/* Right Sticky Booking Card */}
        <div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-floating space-y-6 sticky top-28">
            
            {/* Rent Pricing Header */}
            <div className="pb-4 border-b border-slate-100">
              <div className="text-3xl font-extrabold text-slate-900 font-outfit">
                ₹{property.rentPrice.toLocaleString('en-IN')}
                <span className="text-sm font-normal text-slate-500"> / month</span>
              </div>
              <div className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                <span>Security Deposit:</span>
                <span className="font-bold text-slate-800">₹{property.securityDeposit.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Guarantees */}
            <div className="space-y-2 text-xs font-semibold text-slate-700 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 0% Platform Brokerage Fee
              </div>
              <div className="flex items-center gap-2 text-blue-700">
                <CheckCircle2 className="w-4 h-4 text-blue-600" /> Direct Owner Verification Guaranteed
              </div>
              <div className="flex items-center gap-2 text-indigo-700">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Instant Visit Request Confirmation
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => setShowVisitModal(true)}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                <Calendar className="w-4 h-4" /> Book a Property Visit
              </button>

              <button
                onClick={() => setShowBookModal(true)}
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-2xl shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4 text-teal-400" /> Reserve Room / Flat Now
              </button>
            </div>

            <p className="text-[11px] text-center text-slate-400">
              You won't be charged yet. Visit dates and reservation terms are approved directly by the landlord.
            </p>

          </div>
        </div>

      </div>

      {/* Similar Properties Section */}
      {similarProps.length > 0 && (
        <div className="pt-12 border-t border-slate-200/80 space-y-6">
          <h3 className="text-2xl font-extrabold text-slate-900 font-outfit">Similar Properties in {property.city}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similarProps.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImg(null)}
        >
          <img
            src={selectedImg}
            alt="Expanded preview"
            className="max-w-5xl max-h-[85vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}

      {/* Visit Schedule Modal */}
      {showVisitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 border border-slate-100 animate-fade-in">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 font-outfit flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" /> Schedule Property Visit
              </h3>
              <button onClick={() => setShowVisitModal(false)} className="text-slate-400 hover:text-slate-600 text-xs font-bold">
                ✕
              </button>
            </div>

            {visitSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900 font-outfit">Visit Request Submitted!</h4>
                <p className="text-xs text-slate-500">
                  {property.ownerName} will receive your request for {visitDate} at {visitTime}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleScheduleVisit} className="space-y-4 text-xs font-semibold text-slate-700">
                <div>
                  <label className="block text-slate-500 mb-1">Select Preferred Visit Date</label>
                  <input
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">Select Time Slot</label>
                  <select
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                  >
                    <option value="10:00 AM">Morning: 10:00 AM - 11:30 AM</option>
                    <option value="11:00 AM">Morning: 11:00 AM - 12:30 PM</option>
                    <option value="02:30 PM">Afternoon: 02:30 PM - 04:00 PM</option>
                    <option value="05:00 PM">Evening: 05:00 PM - 06:30 PM</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">Note to Owner (Optional)</label>
                  <textarea
                    rows={2}
                    value={visitNotes}
                    onChange={(e) => setVisitNotes(e.target.value)}
                    placeholder="e.g. Looking to move in next week with family."
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                  />
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowVisitModal(false)}
                    className="w-1/2 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md"
                  >
                    Confirm Visit
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* Reserve Property Modal */}
      {showBookModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 border border-slate-100 animate-fade-in">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 font-outfit flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-600" /> Reserve Property
              </h3>
              <button onClick={() => setShowBookModal(false)} className="text-slate-400 hover:text-slate-600 text-xs font-bold">
                ✕
              </button>
            </div>

            {bookingSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900 font-outfit">Reservation Submitted!</h4>
                <p className="text-xs text-slate-500">
                  Your reservation request has been submitted to {property.ownerName}. Check your Renter dashboard for updates.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReserveBooking} className="space-y-4 text-xs font-semibold text-slate-700">
                <div>
                  <label className="block text-slate-500 mb-1">Target Move-in Date</label>
                  <input
                    type="date"
                    required
                    value={moveInDate}
                    onChange={(e) => setMoveInDate(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                  />
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                  <div className="flex justify-between font-medium text-slate-600">
                    <span>Monthly Rent</span>
                    <span>₹{property.rentPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between font-medium text-slate-600">
                    <span>Refundable Deposit</span>
                    <span>₹{property.securityDeposit.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between font-bold text-slate-900 pt-2 border-t border-slate-200 text-sm">
                    <span>Total Move-in Estimate</span>
                    <span className="text-blue-600">₹{(property.rentPrice + property.securityDeposit).toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowBookModal(false)}
                    className="w-1/2 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-md"
                  >
                    Submit Reservation
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
