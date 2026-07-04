/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CalendarDays, Clock, Scissors, Info, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { Booking } from '../types';

interface AppointmentFormProps {
  importedBlueprint: {
    outfitType: string;
    fabricChoice: string;
    bust: number;
    waist: number;
    hips: number;
    height: number;
    estimatedCost: string;
  } | null;
  onClearBlueprint: () => void;
  onSubmitBooking: (bookingData: Omit<Booking, 'id' | 'createdAt'>) => void;
}

export default function AppointmentForm({ importedBlueprint, onClearBlueprint, onSubmitBooking }: AppointmentFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consultationType, setConsultationType] = useState<'virtual' | 'studio' | 'fitting'>('virtual');
  
  // Set minimum date to tomorrow
  const getTomorrowString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const [date, setDate] = useState(getTomorrowString());
  const [timeSlot, setTimeSlot] = useState('10:00 AM - VIP Atelier Session');
  const [fabricChoice, setFabricChoice] = useState('');
  const [notes, setNotes] = useState('');

  // Sizing inputs
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [bust, setBust] = useState<number | undefined>(undefined);
  const [waist, setWaist] = useState<number | undefined>(undefined);
  const [hips, setHips] = useState<number | undefined>(undefined);
  const [height, setHeight] = useState<number | undefined>(undefined);

  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Auto-inject values when a blueprint is imported from the estimator
  useEffect(() => {
    if (importedBlueprint) {
      setFabricChoice(importedBlueprint.fabricChoice);
      setBust(importedBlueprint.bust);
      setWaist(importedBlueprint.waist);
      setHips(importedBlueprint.hips);
      setHeight(importedBlueprint.height);
      setShowMeasurements(true);
      
      let outfitLabel = 'Evening Gown';
      if (importedBlueprint.outfitType === 'suit') outfitLabel = 'Tailored Suit';
      else if (importedBlueprint.outfitType === 'heritage') outfitLabel = 'Heritage Custom Dress';
      else if (importedBlueprint.outfitType === 'bridal') outfitLabel = 'Bespoke Bridal Gown';

      setNotes(`Imported custom estimator blueprint for a ${outfitLabel}. Estimated project range: ${importedBlueprint.estimatedCost}.`);
    }
  }, [importedBlueprint]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      alert('Please fill out the essential contact fields (Name, Email, and Phone) to book your slot.');
      return;
    }

    const measurementsData = showMeasurements && bust && waist && hips
      ? { bust, waist, hips, height }
      : undefined;

    onSubmitBooking({
      fullName,
      email,
      phone,
      consultationType,
      date,
      timeSlot,
      fabricChoice: fabricChoice || undefined,
      notes,
      measurements: measurementsData
    });

    // Reset Form and trigger success visual state
    setBookingSuccess(true);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setFabricChoice('');
    if (!importedBlueprint) {
      setBust(undefined);
      setWaist(undefined);
      setHips(undefined);
      setHeight(undefined);
      setShowMeasurements(false);
    }
    onClearBlueprint();

    // Auto-clear success banner after 8 seconds
    setTimeout(() => {
      setBookingSuccess(false);
    }, 8000);
  };

  const timeSlots = [
    '10:00 AM - VIP Atelier Session',
    '11:30 AM - Couture Styling Slot',
    '1:30 PM - Virtual Measurement Session',
    '3:00 PM - Initial Concept Consultation',
    '4:30 PM - Evening Gala Bespoke Slot'
  ];

  return (
    <section id="appointment" className="py-24 bg-[#0d0d0d] text-white border-b border-[#c5a880]/10 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.4em] text-[#c5a880] uppercase block mb-3 font-semibold">
            ATELIER SCHEDULING
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium mb-6">
            Schedule a Design <span className="italic font-light text-gold-gradient">Consultation</span>
          </h2>
          <p className="font-sans text-sm text-gray-400 font-light leading-relaxed max-w-xl mx-auto">
            Book an exclusive one-on-one measurement or design consultation. Choose virtual video calls, or reserve a session in our private studio showroom.
          </p>
          <div className="w-16 h-[1px] bg-[#c5a880] mx-auto mt-6" />
        </div>

        {/* Outer Form Grid */}
        <div className="max-w-4xl mx-auto">
          
          {/* Booking success notification banner */}
          {bookingSuccess && (
            <div className="mb-8 p-6 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 rounded-2xl flex items-start gap-4 animate-fade-in-up" id="booking-success-alert">
              <CheckCircle2 size={24} className="text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-emerald-200">Consultation Scheduled Successfully!</h4>
                <p className="font-sans text-xs text-emerald-300/80 leading-relaxed mt-1">
                  Thank you for choosing Stitches by NGO. Your booking is logged in our local database, and a complimentary design guide along with video links or studio pass details have been dispatched to your email.
                </p>
                <p className="font-sans text-[10px] text-emerald-400 font-medium mt-2">
                  *You can track or cancel this appointment at any time using the calendar icon in the header.
                </p>
              </div>
            </div>
          )}

          {/* Blueprint Imported Ribbon Notification */}
          {importedBlueprint && (
            <div className="mb-8 p-4 bg-[#c5a880]/10 border border-[#c5a880]/30 rounded-xl flex items-center justify-between gap-4 animate-pulse">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#c5a880]" />
                <span className="font-sans text-xs text-gray-200">
                  Imported Estimator Blueprint: <strong className="text-[#c5a880]">{importedBlueprint.outfitType.toUpperCase()}</strong> ({importedBlueprint.bust}" x {importedBlueprint.waist}" x {importedBlueprint.hips}")
                </span>
              </div>
              <button
                onClick={onClearBlueprint}
                className="text-[10px] font-sans uppercase tracking-wider text-rose-400 hover:text-rose-300 underline cursor-pointer"
              >
                Clear Import
              </button>
            </div>
          )}

          {/* Form */}
          <form 
            onSubmit={handleSubmit} 
            className="bg-[#121212] border border-white/5 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8"
            id="consultation-booking-form"
          >
            
            {/* Form Section 1: Contacts */}
            <div className="space-y-4">
              <h3 className="font-serif text-lg text-[#c5a880] border-b border-[#c5a880]/15 pb-2">1. Client Contact Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-sans text-gray-400 uppercase tracking-wider mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Connor"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl font-sans text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans text-gray-400 uppercase tracking-wider mb-2">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. sarah@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl font-sans text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans text-gray-400 uppercase tracking-wider mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl font-sans text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Form Section 2: Consultation Specs */}
            <div className="space-y-4">
              <h3 className="font-serif text-lg text-[#c5a880] border-b border-[#c5a880]/15 pb-2">2. Consultation Specifications</h3>
              
              {/* Session Types Selector Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: 'virtual', title: 'Virtual Design Session', desc: 'Secure video link call' },
                  { id: 'studio', title: 'Studio Measurement Fitting', desc: 'Visit our high-end atelier' },
                  { id: 'fitting', title: 'Wardrobe Review Fitting', desc: '1-on-1 style consult' }
                ].map((type) => (
                  <div
                    key={type.id}
                    onClick={() => setConsultationType(type.id as any)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                      consultationType === type.id
                        ? 'bg-[#c5a880]/15 border-[#c5a880] text-white'
                        : 'bg-white/[0.01] border-white/5 hover:border-white/15 text-gray-400'
                    }`}
                  >
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white">{type.title}</span>
                    <span className="text-[10px] text-gray-500 mt-2 font-light">{type.desc}</span>
                  </div>
                ))}
              </div>

              {/* Date and Time Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <label className="block text-xs font-sans text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <CalendarDays size={12} className="text-[#c5a880]" /> Desired Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={getTomorrowString()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl font-sans text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Clock size={12} className="text-[#c5a880]" /> Preferred Slot *
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-4 py-3 bg-[#121212] border border-white/10 rounded-xl font-sans text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                  >
                    {timeSlots.map((slot, idx) => (
                      <option key={idx} value={slot} className="bg-[#121212]">
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Optional Section: Sizing and Fabrics */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#c5a880]/15 pb-2">
                <h3 className="font-serif text-lg text-[#c5a880] flex items-center gap-1.5">
                  <Scissors size={16} /> 3. Sizing &amp; Fabrics (Optional)
                </h3>
                <button
                  type="button"
                  onClick={() => setShowMeasurements(!showMeasurements)}
                  className="text-xs text-gray-400 hover:text-white uppercase tracking-widest font-sans font-semibold underline cursor-pointer"
                >
                  {showMeasurements ? 'Hide Dimensions' : 'Show Sizing Blocks'}
                </button>
              </div>

              {showMeasurements && (
                <div className="p-6 bg-white/[0.01] border border-white/5 rounded-2xl space-y-6 animate-fade-in-up">
                  
                  {/* Fabric Input */}
                  <div>
                    <label className="block text-xs font-sans text-gray-400 uppercase tracking-wider mb-2">Preferred Textile Grade</label>
                    <input
                      type="text"
                      placeholder="e.g. Mulberry Silk Satin, French Lace, or Aso-Oke"
                      value={fabricChoice}
                      onChange={(e) => setFabricChoice(e.target.value)}
                      className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl font-sans text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                    />
                  </div>

                  {/* Manual Coordinates */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-[10px] font-sans text-gray-500 uppercase tracking-wider mb-1.5">Bust (Inches)</label>
                      <input
                        type="number"
                        min="25"
                        max="60"
                        placeholder="e.g. 36"
                        value={bust || ''}
                        onChange={(e) => setBust(e.target.value ? parseInt(e.target.value) : undefined)}
                        className="w-full px-3 py-2 bg-white/[0.02] border border-white/10 rounded-lg font-sans text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-sans text-gray-500 uppercase tracking-wider mb-1.5">Waist (Inches)</label>
                      <input
                        type="number"
                        min="18"
                        max="55"
                        placeholder="e.g. 28"
                        value={waist || ''}
                        onChange={(e) => setWaist(e.target.value ? parseInt(e.target.value) : undefined)}
                        className="w-full px-3 py-2 bg-white/[0.02] border border-white/10 rounded-lg font-sans text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-sans text-gray-500 uppercase tracking-wider mb-1.5">Hips (Inches)</label>
                      <input
                        type="number"
                        min="25"
                        max="65"
                        placeholder="e.g. 38"
                        value={hips || ''}
                        onChange={(e) => setHips(e.target.value ? parseInt(e.target.value) : undefined)}
                        className="w-full px-3 py-2 bg-white/[0.02] border border-white/10 rounded-lg font-sans text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-sans text-gray-500 uppercase tracking-wider mb-1.5">Height (Inches)</label>
                      <input
                        type="number"
                        min="50"
                        max="90"
                        placeholder="e.g. 65"
                        value={height || ''}
                        onChange={(e) => setHeight(e.target.value ? parseInt(e.target.value) : undefined)}
                        className="w-full px-3 py-2 bg-white/[0.02] border border-white/10 rounded-lg font-sans text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-[11px] text-gray-400 font-sans italic bg-[#c5a880]/5 py-2 px-3 rounded-lg">
                    <Info size={12} className="text-[#c5a880]" />
                    <span>Providing sizing helps Ngozi outline a custom drapery sketch before she hops on your call.</span>
                  </div>

                </div>
              )}
            </div>

            {/* Custom Notes */}
            <div className="space-y-2">
              <label className="block text-xs font-sans text-gray-400 uppercase tracking-wider mb-2">Atelier Custom Styling Notes</label>
              <textarea
                rows={4}
                placeholder="Share your inspiration, red-carpet event timeline, custom silhouette vision, or list specific pieces from our Lookbook you adore..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-xl font-sans text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors resize-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-gray-400 font-sans">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                <span>Atelier open for booking slots this month.</span>
              </div>
              
              <button
                type="submit"
                className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#dfc7a7] to-[#c5a880] text-[#121212] font-sans text-xs tracking-widest uppercase font-semibold rounded-lg hover:from-[#c5a880] hover:to-[#a8895f] transition-all duration-300 shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                id="submit-booking-btn"
              >
                Request Atelier Session <Send size={12} />
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
