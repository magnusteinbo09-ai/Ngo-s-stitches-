/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ASSETS } from '../data';

interface HeroProps {
  onExploreCollections: () => void;
  onBookConsultation: () => void;
}

export default function Hero({ onExploreCollections, onBookConsultation }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0d0d0d]">
      
      {/* Background Image with elegant luxury dark overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={ASSETS.heroBanner}
          alt="Stitches by NGO haute couture emerald gown"
          className="w-full h-full object-cover object-center opacity-85 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Soft elegant gradient overlays to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/50 to-[#121212]/30" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Decorative Atelier Accents */}
      <div className="absolute top-10 left-10 hidden lg:block z-10 text-[11px] text-[#c5a880] tracking-[0.5em] uppercase pointer-events-none border-l border-[#c5a880]/30 pl-4 py-1">
        Atelier No. 04 / Autumn Collection
      </div>
      <div className="absolute bottom-10 right-10 hidden lg:block z-10 text-[11px] text-gray-400 tracking-[0.3em] uppercase pointer-events-none border-r border-white/20 pr-4 py-1">
        Precision hand-stitched details
      </div>

      {/* Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          {/* Tagline / Category */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Sparkles size={14} className="text-[#c5a880] animate-pulse" />
            <span className="text-[11px] sm:text-xs font-sans tracking-[0.3em] text-gray-300 uppercase font-medium">
              HAUTE COUTURE &amp; BESPOKE TAILORING
            </span>
          </div>

          {/* Main Luxury Title */}
          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-medium text-white leading-tight tracking-tight">
            Crafting Your <br />
            <span className="text-gold-gradient italic font-light">Perfect Silhouette</span>
          </h1>

          {/* Body Description */}
          <p className="max-w-xl mx-auto font-sans text-sm sm:text-base text-gray-300 font-light leading-relaxed tracking-wide">
            Where ancestral heritage meets modern architectural lines. Stitches by NGO designs bespoke, masterfully tailored creations tailored to your exact measurements.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            
            <button
              onClick={onBookConsultation}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#dfc7a7] to-[#c5a880] hover:from-[#c5a880] hover:to-[#a8895f] text-[#121212] font-sans text-xs tracking-[0.25em] uppercase font-semibold rounded-lg shadow-xl hover:shadow-2xl hover:shadow-[#c5a880]/10 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              id="hero-book-btn"
            >
              Book Consultation 
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={onExploreCollections}
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#c5a880] text-white font-sans text-xs tracking-[0.25em] uppercase font-medium rounded-lg backdrop-blur-md transition-all duration-300 flex items-center justify-center cursor-pointer"
              id="hero-explore-btn"
            >
              Explore Collection
            </button>

          </div>

          {/* Quick Pillars/Benefits Row */}
          <div className="grid grid-cols-3 gap-2 sm:gap-6 pt-16 max-w-3xl mx-auto border-t border-white/10 mt-12">
            <div className="text-center">
              <span className="block font-serif text-xl sm:text-3xl text-[#c5a880] font-light">100%</span>
              <span className="block font-sans text-[9px] sm:text-[10px] tracking-widest text-gray-400 uppercase mt-1">Bespoke Fitting</span>
            </div>
            <div className="text-center border-x border-white/10 px-2">
              <span className="block font-serif text-xl sm:text-3xl text-[#c5a880] font-light">Heritage</span>
              <span className="block font-sans text-[9px] sm:text-[10px] tracking-widest text-gray-400 uppercase mt-1">Modern Infusion</span>
            </div>
            <div className="text-center">
              <span className="block font-serif text-xl sm:text-3xl text-[#c5a880] font-light">Elite</span>
              <span className="block font-sans text-[9px] sm:text-[10px] tracking-widest text-gray-400 uppercase mt-1">Global Delivery</span>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Elegant Bottom Wave/Curve Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#121212] to-transparent pointer-events-none" />
    </section>
  );
}
