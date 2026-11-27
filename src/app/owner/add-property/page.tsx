'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Building, MapPin, IndianRupee, Image as ImageIcon, 
  Plus, Trash2, CheckCircle2, ShieldCheck, ArrowLeft, Video 
} from 'lucide-react';
import { PropertyType, FurnishedStatus, SuitableFor } from '@/types';

const SAMPLE_PRESET_IMAGES = [
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
];

export default function AddPropertyPage() {
  const router = useRouter();
  const { addProperty, currentUser } = useApp();

  // Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState<PropertyType>('Flat');
  const [rentPrice, setRentPrice] = useState<number>(25000);
  const [securityDeposit, setSecurityDeposit] = useState<number>(50000);
  const [location, setLocation] = useState('');
  const [fullAddress, setFullAddress] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [state, setState] = useState('Karnataka');
  const [pincode, setPincode] = useState('560038');
  const [googleMapUrl, setGoogleMapUrl] = useState('');

  const [rooms, setRooms] = useState<number>(2);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [furnishedStatus, setFurnishedStatus] = useState<FurnishedStatus>('Semi-Furnished');
  const [parking, setParking] = useState<boolean>(true);
  const [wifi, setWifi] = useState<boolean>(true);
  const [waterSupply, setWaterSupply] = useState('24/7 Water');
  const [electricityBackup, setElectricityBackup] = useState<boolean>(true);

  const [suitableFor, setSuitableFor] = useState<SuitableFor[]>(['Working Professional', 'Family']);
  const [description, setDescription] = useState('');

  // Image list
  const [images, setImages] = useState<string[]>([SAMPLE_PRESET_IMAGES[0]]);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleSuitable = (tag: SuitableFor) => {
    setSuitableFor(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleAddImageUrl = () => {
    if (customImageUrl.trim()) {
      setImages(prev => [...prev, customImageUrl.trim()]);
      setCustomImageUrl('');
    }
  };

  const handleSelectPresetImage = (url: string) => {
    if (!images.includes(url)) {
      setImages(prev => [...prev, url]);
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location || !fullAddress || images.length === 0) {
      alert('Please fill out all required fields and add at least one property image.');
      return;
    }

    setIsSubmitting(true);

    const ownerId = currentUser?.id || 'user-owner-1';
    const ownerName = currentUser?.name || 'Rajesh Verma';
    const ownerPhone = currentUser?.phone || '+91 98123 45678';
    const ownerEmail = currentUser?.email || 'owner@demo.com';

    addProperty({
      title,
      type,
      rentPrice: Number(rentPrice),
      securityDeposit: Number(securityDeposit),
      location,
      fullAddress,
      googleMapUrl,
      city,
      state,
      pincode,
      rooms: Number(rooms),
      bathrooms: Number(bathrooms),
      furnishedStatus,
      parking,
      wifi,
      waterSupply,
      electricityBackup,
      suitableFor,
      description,
      images,
      videoUrl,
      status: 'Available',
      verified: currentUser?.verificationStatus === 'Verified',
      featured: true,
      ownerId,
      ownerName,
      ownerPhone,
      ownerEmail,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/owner/dashboard');
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Cancel
        </button>
        <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
          0% Platform Listing Commission
        </span>
      </div>

      <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-floating space-y-8">
        
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
            Add New Property Listing
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Provide accurate details to attract verified renters quickly across India.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 text-xs font-semibold text-slate-700">
          
          {/* Basic Details Section */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 font-outfit uppercase tracking-wider text-blue-600">
              1. Basic Information
            </h3>

            <div>
              <label className="block mb-1 text-slate-700">Property Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Spacious 2BHK Flat with Balcony in Indiranagar"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block mb-1 text-slate-700">Property Type *</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as PropertyType)}
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                >
                  <option value="Flat">Flat / Apartment</option>
                  <option value="Room">Private Single Room</option>
                  <option value="PG">PG / Co-living</option>
                  <option value="House">Independent House / Villa</option>
                  <option value="Hostel">Hostel</option>
                  <option value="Shop">Shop / Office</option>
                </select>
              </div>

              <div>
                <label className="block mb-1 text-slate-700">Monthly Rent (₹) *</label>
                <input
                  type="number"
                  required
                  value={rentPrice}
                  onChange={(e) => setRentPrice(Number(e.target.value))}
                  placeholder="e.g. 25000"
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <div>
                <label className="block mb-1 text-slate-700">Security Deposit (₹) *</label>
                <input
                  type="number"
                  required
                  value={securityDeposit}
                  onChange={(e) => setSecurityDeposit(Number(e.target.value))}
                  placeholder="e.g. 50000"
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Location Section */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 font-outfit uppercase tracking-wider text-blue-600">
              2. Location & Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block mb-1 text-slate-700">City *</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                >
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi NCR">Delhi NCR</option>
                  <option value="Pune">Pune</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Goa">Goa</option>
                </select>
              </div>

              <div>
                <label className="block mb-1 text-slate-700">Locality / Area *</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Indiranagar 100ft Road"
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <div>
                <label className="block mb-1 text-slate-700">Pincode *</label>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="e.g. 560038"
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-slate-700">Full Address *</label>
              <textarea
                rows={2}
                required
                value={fullAddress}
                onChange={(e) => setFullAddress(e.target.value)}
                placeholder="e.g. Flat 302, Green Acres Apt, 12th Main Road, Indiranagar, Bengaluru"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>
          </div>

          {/* Specifications & Amenities */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 font-outfit uppercase tracking-wider text-blue-600">
              3. Specifications & Amenities
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block mb-1 text-slate-700">Bedrooms / Rooms</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={rooms}
                  onChange={(e) => setRooms(Number(e.target.value))}
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <div>
                <label className="block mb-1 text-slate-700">Bathrooms</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(Number(e.target.value))}
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <div>
                <label className="block mb-1 text-slate-700">Furnishing Status</label>
                <select
                  value={furnishedStatus}
                  onChange={(e) => setFurnishedStatus(e.target.value as FurnishedStatus)}
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                >
                  <option value="Fully-Furnished">Fully-Furnished</option>
                  <option value="Semi-Furnished">Semi-Furnished</option>
                  <option value="Unfurnished">Unfurnished</option>
                </select>
              </div>
            </div>

            {/* Amenities Toggles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <label className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer">
                <input
                  type="checkbox"
                  checked={wifi}
                  onChange={(e) => setWifi(e.target.checked)}
                  className="rounded text-blue-600 w-4 h-4"
                />
                <span className="font-semibold text-slate-800">Wi-Fi Internet</span>
              </label>

              <label className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer">
                <input
                  type="checkbox"
                  checked={parking}
                  onChange={(e) => setParking(e.target.checked)}
                  className="rounded text-blue-600 w-4 h-4"
                />
                <span className="font-semibold text-slate-800">Car Parking</span>
              </label>

              <label className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer">
                <input
                  type="checkbox"
                  checked={electricityBackup}
                  onChange={(e) => setElectricityBackup(e.target.checked)}
                  className="rounded text-blue-600 w-4 h-4"
                />
                <span className="font-semibold text-slate-800">Power Backup</span>
              </label>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <input
                  type="text"
                  value={waterSupply}
                  onChange={(e) => setWaterSupply(e.target.value)}
                  placeholder="Water Supply"
                  className="w-full bg-transparent focus:outline-none font-semibold text-slate-800"
                />
              </div>
            </div>

            {/* Suitable For Tags */}
            <div className="space-y-2 pt-2">
              <label className="block text-slate-700 font-bold">Suitable Tenant Preference (Select All That Apply)</label>
              <div className="flex flex-wrap gap-2">
                {(['Student', 'Family', 'Bachelor', 'Female', 'Working Professional'] as SuitableFor[]).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleSuitable(tag)}
                    className={`px-4 py-2 rounded-full border transition-all ${
                      suitableFor.includes(tag)
                        ? 'bg-blue-600 text-white border-blue-600 font-bold'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Images Section */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 font-outfit uppercase tracking-wider text-blue-600">
              4. Property Photos & Video
            </h3>

            {/* Preset Samples Picker */}
            <div>
              <label className="block text-slate-500 mb-2">Click to add sample property photos:</label>
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {SAMPLE_PRESET_IMAGES.map((preset, i) => (
                  <img
                    key={i}
                    src={preset}
                    alt={`Sample ${i}`}
                    onClick={() => handleSelectPresetImage(preset)}
                    className="w-20 h-14 object-cover rounded-xl border-2 border-slate-200 cursor-pointer hover:border-blue-600 hover:scale-105 transition-all"
                  />
                ))}
              </div>
            </div>

            {/* Custom Image URL input */}
            <div className="flex gap-2">
              <input
                type="url"
                value={customImageUrl}
                onChange={(e) => setCustomImageUrl(e.target.value)}
                placeholder="Or paste image URL (e.g. Unsplash or Cloudinary)..."
                className="flex-grow p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>

            {/* Selected Images Grid */}
            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {images.map((img, idx) => (
                  <div key={idx} className="relative aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 group">
                    <img src={img} alt={`Uploaded ${idx}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-2 right-2 p-1.5 bg-rose-600 text-white rounded-full opacity-90 hover:opacity-100"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div>
              <label className="block mb-1 text-slate-700">Video Walkthrough URL (Optional)</label>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="YouTube or Cloudinary video link..."
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 font-outfit uppercase tracking-wider text-blue-600">
              5. Description
            </h3>

            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the highlight of your property, nearby metro stations, market distance, and house rules..."
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
            />
          </div>

          {/* Submit Action */}
          <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3.5 bg-slate-100 text-slate-700 font-bold rounded-full hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-lg shadow-blue-500/25 flex items-center gap-2 transition-all hover:scale-105"
            >
              {isSubmitting ? 'Publishing Listing...' : 'Publish Property Listing'}
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}
