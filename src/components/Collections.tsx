/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, Info, X, Check, ArrowRight, MessageSquareCode } from 'lucide-react';
import { CollectionItem } from '../types';
import { COLLECTIONS } from '../data';

interface CollectionsProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onInquirePiece: (item: CollectionItem) => void;
}

type FilterCategory = 'all' | 'couture' | 'heritage' | 'rtw' | 'bridal';

export default function Collections({ favoriteIds, onToggleFavorite, onInquirePiece }: CollectionsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [selectedPiece, setSelectedPiece] = useState<CollectionItem | null>(null);

  const filteredCollections = activeFilter === 'all'
    ? COLLECTIONS
    : COLLECTIONS.filter(item => item.category === activeFilter);

  const filterTabs: { label: string, val: FilterCategory }[] = [
    { label: 'All Designs', val: 'all' },
    { label: 'Haute Couture', val: 'couture' },
    { label: 'Heritage Custom', val: 'heritage' },
    { label: 'Ready-To-Wear', val: 'rtw' },
    { label: 'Bespoke Bridal', val: 'bridal' }
  ];

  return (
    <section id="collections" className="py-24 bg-[#0d0d0d] text-white border-b border-[#c5a880]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.4em] text-[#c5a880] uppercase block mb-3 font-semibold">
            THE LOOKBOOK &amp; PORTFOLIO
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium mb-6">
            Bespoke <span className="italic font-light text-gold-gradient">Masterpieces</span>
          </h2>
          <p className="font-sans text-sm text-gray-400 font-light leading-relaxed max-w-xl mx-auto">
            Explore our curated selections of architectural garments. Click on any design to inspect the raw materials, structural details, and commission options.
          </p>
          <div className="w-16 h-[1px] bg-[#c5a880] mx-auto mt-6" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.val}
              onClick={() => setActiveFilter(tab.val)}
              className={`px-5 py-2.5 rounded-full font-sans text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-300 border cursor-pointer ${
                activeFilter === tab.val
                  ? 'bg-[#c5a880] text-[#121212] border-[#c5a880] shadow-lg shadow-[#c5a880]/10'
                  : 'bg-white/5 border-white/5 hover:border-[#c5a880]/40 text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredCollections.map((item) => {
            const isFav = favoriteIds.includes(item.id);
            return (
              <div 
                key={item.id}
                className="group bg-[#121212] border border-white/5 rounded-2xl overflow-hidden hover:border-[#c5a880]/30 transition-all duration-500 hover:shadow-2xl hover:shadow-[#c5a880]/5 flex flex-col h-full"
                id={`piece-card-${item.id}`}
              >
                
                {/* Product Image Frame */}
                <div className="relative overflow-hidden aspect-[3/4] bg-white/5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 bg-[#121212]/90 border border-[#c5a880]/30 text-[#c5a880] text-[9px] font-sans tracking-widest uppercase font-semibold py-1 px-3 rounded-full backdrop-blur-sm shadow-md">
                    {item.category === 'rtw' ? 'Ready-To-Wear' : item.category}
                  </span>

                  {/* Top Heart Button Overlay */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(item.id);
                    }}
                    className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-sm transition-all duration-300 shadow-md ${
                      isFav 
                        ? 'bg-[#c5a880] text-[#121212] scale-110' 
                        : 'bg-[#121212]/80 hover:bg-[#c5a880] text-white hover:text-[#121212]'
                    }`}
                    title={isFav ? 'Remove from Saved' : 'Save Design'}
                  >
                    <Heart size={15} className={isFav ? 'fill-current' : ''} />
                  </button>

                  {/* Hover Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setSelectedPiece(item)}
                      className="px-4 py-2 bg-white text-[#121212] font-sans text-[10px] tracking-widest uppercase font-semibold rounded-lg hover:bg-[#c5a880] hover:text-[#121212] transition-all duration-300 flex items-center gap-1 cursor-pointer"
                    >
                      <Info size={12} /> Inspect Detail
                    </button>
                  </div>

                </div>

                {/* Info Area */}
                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="font-serif text-lg text-white group-hover:text-[#c5a880] transition-colors duration-300 font-medium">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-gray-400 font-light mt-2 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="block text-[9px] text-gray-500 uppercase tracking-widest">Commission Est.</span>
                      <span className="text-sm font-sans text-[#c5a880] font-semibold">{item.priceEstimate}</span>
                    </div>
                    
                    <button
                      onClick={() => setSelectedPiece(item)}
                      className="text-white group-hover:text-[#c5a880] text-xs font-sans font-medium tracking-wider uppercase inline-flex items-center gap-1 transition-colors duration-300"
                    >
                      Spec List <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Piece Detail Slider Overlay / Modal */}
        {selectedPiece && (
          <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center px-4" id="piece-detail-modal">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/85 backdrop-blur-sm transition-opacity" 
              onClick={() => setSelectedPiece(null)}
            />
            
            {/* Box Container */}
            <div className="relative bg-[#181818] border border-[#c5a880]/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10 flex flex-col lg:flex-row animate-fade-in-up">
              
              {/* Image Column */}
              <div className="lg:w-1/2 relative bg-black">
                <img
                  src={selectedPiece.image}
                  alt={selectedPiece.title}
                  className="w-full h-full max-h-[50vh] lg:max-h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                
                {/* Favorite Overlay */}
                <button
                  onClick={() => onToggleFavorite(selectedPiece.id)}
                  className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-sm transition-all duration-300 shadow-md ${
                    favoriteIds.includes(selectedPiece.id)
                      ? 'bg-[#c5a880] text-[#121212]'
                      : 'bg-black/60 text-white hover:bg-[#c5a880] hover:text-[#121212]'
                  }`}
                >
                  <Heart size={18} className={favoriteIds.includes(selectedPiece.id) ? 'fill-current' : ''} />
                </button>
              </div>

              {/* Specification Details Column */}
              <div className="p-6 sm:p-8 lg:w-1/2 flex flex-col justify-between">
                <div>
                  
                  {/* Close button */}
                  <div className="flex justify-between items-start border-b border-[#c5a880]/15 pb-4 mb-4">
                    <div>
                      <span className="text-[10px] font-sans text-[#c5a880] tracking-[0.3em] uppercase block mb-1">
                        {selectedPiece.category === 'rtw' ? 'Ready-To-Wear' : selectedPiece.category} DESIGN
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white">{selectedPiece.title}</h3>
                    </div>
                    <button
                      onClick={() => setSelectedPiece(null)}
                      className="p-1.5 rounded-full border border-white/10 hover:border-white/30 text-gray-400 hover:text-white transition-colors"
                      id="close-piece-modal"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-gray-300 font-light leading-relaxed mb-6">
                    {selectedPiece.description}
                  </p>

                  {/* Fabrication Details List */}
                  <div className="space-y-4 mb-6">
                    <h4 className="font-sans text-[11px] font-semibold tracking-widest uppercase text-[#c5a880]">Tailoring Specifications</h4>
                    <ul className="space-y-2">
                      {selectedPiece.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 text-xs text-gray-400 font-light">
                          <Check size={12} className="text-[#c5a880] mt-0.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Fabrics Recommended */}
                  <div className="mb-6">
                    <h4 className="font-sans text-[11px] font-semibold tracking-widest uppercase text-[#c5a880] mb-2">Fabric Palette Available</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPiece.fabricOptions.map((opt, oIdx) => (
                        <span key={oIdx} className="text-[10px] font-sans px-2.5 py-1 bg-white/5 text-gray-300 rounded border border-white/5 font-light">
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Bottom Order / Consultation Bridge CTA */}
                <div className="pt-6 border-t border-[#c5a880]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block">Est. Commission Cost</span>
                    <span className="text-xl font-sans text-[#c5a880] font-semibold">{selectedPiece.priceEstimate}</span>
                  </div>

                  <button
                    onClick={() => {
                      onInquirePiece(selectedPiece);
                      setSelectedPiece(null);
                    }}
                    className="w-full sm:w-auto px-5 py-3 bg-[#c5a880] hover:bg-[#a8895f] text-[#121212] font-sans text-xs tracking-widest uppercase font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquareCode size={14} /> Request Silhouette Fitting
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
