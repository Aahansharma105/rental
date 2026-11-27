'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { ShieldCheck, CheckCircle2, FileText, ArrowLeft, Upload } from 'lucide-react';

export default function OwnerVerificationPage() {
  const router = useRouter();
  const { currentUser, submitVerification } = useApp();

  const [aadhaarNo, setAadhaarNo] = useState('');
  const [panNo, setPanNo] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aadhaarNo || !panNo) return;
    submitVerification(aadhaarNo, panNo);
    setSubmitted(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-4 py-2 rounded-full border border-slate-200"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-floating space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 font-outfit">
            Get Verified Owner Badge
          </h1>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Verified landlords receive a green checkmark badge on all listings, gaining 3x more renter inquiries and priority search ranking.
          </p>
        </div>

        {submitted || currentUser?.verificationStatus === 'Verified' ? (
          <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-2 text-emerald-900">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h3 className="text-base font-bold font-outfit">Identity Verification Complete!</h3>
            <p className="text-xs text-emerald-700">
              Your account holds the official Verified Owner status. All your properties display the Verified Badge.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-slate-700">
            <div>
              <label className="block mb-1 text-slate-600">Aadhaar Number (12 Digits) *</label>
              <input
                type="text"
                required
                maxLength={14}
                value={aadhaarNo}
                onChange={(e) => setAadhaarNo(e.target.value)}
                placeholder="e.g. 5489 1234 9812"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-600">PAN Card Number (10 Characters) *</label>
              <input
                type="text"
                required
                maxLength={10}
                value={panNo}
                onChange={(e) => setPanNo(e.target.value.toUpperCase())}
                placeholder="e.g. ABCDE1234F"
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 font-medium uppercase"
              />
            </div>

            <div>
              <label className="block mb-1 text-slate-600">Upload Aadhaar / PAN Document Proof</label>
              <div className="p-6 border-2 border-dashed border-slate-200 rounded-2xl text-center bg-slate-50 hover:bg-slate-100/80 cursor-pointer">
                <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                <span className="text-xs font-bold text-slate-700">Click to upload identity document</span>
                <p className="text-[10px] text-slate-400 mt-0.5">Supports JPG, PNG, PDF up to 10MB</p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Submit For Instant Verification
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
