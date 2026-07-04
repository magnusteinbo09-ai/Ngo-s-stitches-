/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Youtube, Sparkles, Scissors, ArrowRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setIsSubscribed(false);
    }, 6000);
  };

  return (
    <footer className="bg-[#0b0b0b] text-white pt-20 pb-10 border-t border-[#c5a880]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Column 1: Brand (4 cols) */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#dfc7a7] to-[#c5a880] flex items-center justify-center text-[#121212]">
                <Scissors size={14} className="stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-semibold tracking-wide uppercase leading-none">
                  stitches
                </span>
                <span className="font-sans text-[8px] tracking-[0.4em] text-[#c5a880] uppercase ml-0.5">
                  by NGO
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-gray-400 font-light leading-relaxed tracking-wide">
              An architectural exploration of tailoring, heritage textiles, and luxury silhouettes designed to outline the absolute poise, power, and beauty of the modern global citizen.
            </p>

            <div className="flex items-center gap-4 text-gray-400">
              <a href="#instagram" className="hover:text-[#c5a880] transition-colors" title="Instagram portfolio">
                <Instagram size={16} />
              </a>
              <a href="#youtube" className="hover:text-[#c5a880] transition-colors" title="Youtube runway">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Studio addresses (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans text-[11px] font-semibold tracking-widest uppercase text-[#c5a880]">The Fitting Showrooms</h4>
            <div className="space-y-4 text-xs font-sans text-gray-400 font-light">
              
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-gray-200 font-medium">Atelier Suite A: Kensington</strong>
                  <span>24 High Street Kensington, London, W8 4PT</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-gray-200 font-medium">Studio Suite B: Victoria Island</strong>
                  <span>Plot 12, Adeola Odeku, Victoria Island, Lagos</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Phone size={14} className="text-[#c5a880]" />
                <span>+44 (0) 20 7946 0912 / +234 803 112 3456</span>
              </div>
            </div>
          </div>

          {/* Column 3: Exclusive newsletter signup (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans text-[11px] font-semibold tracking-widest uppercase text-[#c5a880]">Trunk Show Invitations</h4>
            <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
              Subscribe to receive exclusive access to Autumn/Winter trunk previews, runway invitations, and boutique reservation blocks.
            </p>

            {isSubscribed ? (
              <div className="p-3.5 bg-[#c5a880]/15 border border-[#c5a880]/20 text-[#c5a880] text-xs rounded-lg animate-fade-in-up flex items-center gap-2">
                <Sparkles size={14} className="animate-pulse" />
                <span>Added to the private registry. Welcome.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow px-3 py-2.5 bg-white/[0.03] border border-white/10 rounded-md text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#c5a880] transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#c5a880] hover:bg-[#a8895f] text-[#121212] font-semibold rounded-md transition-colors cursor-pointer"
                >
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Showroom visual grid map floor layout */}
        <div className="py-12 border-b border-white/5 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h4 className="font-serif text-lg text-[#c5a880] mb-2 font-medium">The Showroom Fitting Experience</h4>
            <p className="font-sans text-xs text-gray-400 font-light max-w-md leading-relaxed">
              Explore the architectural zones of our London studio, mapped for ultimate private consultations. Every zone is sound-dampened to guarantee full privacy during client measurements.
            </p>
          </div>

          {/* Creative SVG blueprint map */}
          <div className="w-full lg:w-96 bg-[#121212] border border-[#c5a880]/15 rounded-xl p-4 font-mono text-[9px] text-gray-500 space-y-2">
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span>NGO LONDON BLUEPRINT</span>
              <span className="text-[#c5a880]">SCALE: 1:50</span>
            </div>
            
            {/* Visual rows representing fitting suites */}
            <div className="grid grid-cols-3 gap-2 h-16 text-center">
              <div className="border border-[#c5a880]/10 flex flex-col items-center justify-center rounded p-1 bg-white/[0.01]">
                <span className="text-gray-400">ZONE A</span>
                <span className="text-[7px]">Reception Bar</span>
              </div>
              <div className="border border-[#c5a880]/30 flex flex-col items-center justify-center rounded p-1 bg-[#c5a880]/5">
                <span className="text-[#c5a880]">ZONE B</span>
                <span className="text-[7px] text-gray-300">Couture Drapery</span>
              </div>
              <div className="border border-[#c5a880]/10 flex flex-col items-center justify-center rounded p-1 bg-white/[0.01]">
                <span className="text-gray-400">ZONE C</span>
                <span className="text-[7px]">Virtual Hub</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[8px] text-gray-600">
              <span>● Private Entry Alley</span>
              <span>● Fitting Mirror Suite: 400 sq.ft.</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-gray-500">
          <p>© 2026 Stitches by NGO. All Rights Reserved. Crafted for high fashion.</p>
          <div className="flex items-center gap-6">
            <a href="#terms" className="hover:text-[#c5a880] transition-colors">Terms of Service</a>
            <a href="#privacy" className="hover:text-[#c5a880] transition-colors">Privacy Charter</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
