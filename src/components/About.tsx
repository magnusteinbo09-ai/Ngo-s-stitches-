/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, Feather, Sparkles, MapPin } from 'lucide-react';
import { ASSETS } from '../data';

export default function About() {
  const steps = [
    {
      num: '01',
      title: 'Structural Draft',
      desc: 'We sketch silhouettes based on individual geometry, balancing classical drape with contemporary proportions.'
    },
    {
      num: '02',
      title: 'Heritage Fabrics',
      desc: 'We source luxury Italian crepe, gilded French lace, and authentic hand-woven ethnic fabrics to form your canvas.'
    },
    {
      num: '03',
      title: 'Golden Stitching',
      desc: 'Every seam is assembled by master tailors with silk-thread stitching, invisible closures, and custom internal corsetry.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#121212] text-white border-b border-[#c5a880]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.4em] text-[#c5a880] uppercase block mb-3 font-semibold">
            THE ATELIER STORY
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium mb-6">
            Meet the Designer Behind <br />
            <span className="italic font-light text-gold-gradient">Stitches by NGO</span>
          </h2>
          <div className="w-16 h-[1px] bg-[#c5a880] mx-auto" />
        </div>

        {/* Two-Column Brand Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Column 1: Image Frame */}
          <div className="lg:col-span-5 relative" id="designer-portrait-container">
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-[#c5a880]/20 to-transparent blur-lg opacity-40" />
            <div className="relative border border-[#c5a880]/20 rounded-2xl p-3 bg-white/5 backdrop-blur-md">
              <img
                src={ASSETS.designerNgo}
                alt="Ngo in her design studio atelier"
                className="w-full h-auto aspect-square object-cover rounded-xl shadow-2xl filter brightness-95"
                referrerPolicy="no-referrer"
              />
              {/* Location Badge Overlay */}
              <div className="absolute bottom-6 left-6 bg-[#121212]/95 border border-[#c5a880]/30 py-2 px-4 rounded-full flex items-center gap-2 backdrop-blur-sm shadow-xl">
                <MapPin size={14} className="text-[#c5a880]" />
                <span className="font-sans text-[10px] tracking-widest uppercase text-gray-200">
                  Studio Lagos &amp; London
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Content & Philosophy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl font-light italic text-[#c5a880]">
                "Every stitch is an act of architecture, crafted to honor your strength."
              </h3>
              <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed tracking-wide">
                Founded by visionary couturier Ngozi (NGO), our atelier is born out of a passion to bridge generational heritage craftsmanship with high-end global fashion. We believe that garments should never merely be worn—they must empower, tell a story, and stand as wearable sculptures.
              </p>
              <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed tracking-wide">
                Each collection piece or bespoke commission undergoes rigorous fitting formulation, hand-beading, and is carefully tailored to ensure seamless, comfortable movement, absolute visual balance, and timeless aesthetic power.
              </p>
            </div>

            {/* Core Values / Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-start gap-3">
                <div className="p-2 bg-[#c5a880]/10 rounded-lg text-[#c5a880]">
                  <Feather size={18} />
                </div>
                <div>
                  <h4 className="font-sans text-xs uppercase tracking-wider text-gray-200 font-semibold mb-1">Precision Fit</h4>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">Custom sculpted layouts designed around 24 distinct body points.</p>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-start gap-3">
                <div className="p-2 bg-[#c5a880]/10 rounded-lg text-[#c5a880]">
                  <Award size={18} />
                </div>
                <div>
                  <h4 className="font-sans text-xs uppercase tracking-wider text-gray-200 font-semibold mb-1">Legacy Fabrics</h4>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">Premium Italian wools, gilded French lace, and hand-woven silks.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* The Process Timeline Section */}
        <div className="mt-24 pt-16 border-t border-white/5">
          <div className="text-center mb-12">
            <span className="text-[10px] font-sans tracking-[0.3em] text-[#c5a880] uppercase block mb-1">
              OUR HAND-STITCHED BLUEPRINT
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium">
              The Journey of a Garment
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative p-6 bg-white/[0.02] border border-white/5 rounded-xl hover:border-[#c5a880]/30 transition-all duration-300">
                <span className="absolute top-4 right-4 font-serif text-4xl text-[#c5a880]/10 font-bold leading-none">
                  {step.num}
                </span>
                <h4 className="font-serif text-lg text-[#c5a880] mb-2 font-medium">
                  {step.title}
                </h4>
                <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
