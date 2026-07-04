/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Ruler, Sparkles, HelpCircle, Scissors, ArrowRight, Layers } from 'lucide-react';

interface BespokeCalculatorProps {
  onApplyBlueprint: (blueprintData: {
    outfitType: string;
    fabricChoice: string;
    bust: number;
    waist: number;
    hips: number;
    height: number;
    estimatedCost: string;
  }) => void;
}

export default function BespokeCalculator({ onApplyBlueprint }: BespokeCalculatorProps) {
  const [outfitType, setOutfitType] = useState('gown');
  const [fabricGrade, setFabricGrade] = useState('silk');
  
  // Measurements in inches
  const [bust, setBust] = useState(36);
  const [waist, setWaist] = useState(28);
  const [hips, setHips] = useState(38);
  const [height, setHeight] = useState(65); // 5'5"
  
  const [estimatedCost, setEstimatedCost] = useState('$2,200');
  const [silhouetteType, setSilhouetteType] = useState('Classic Fit');
  const [tailoringTip, setTailoringTip] = useState('');

  // Calculate pricing & design tips dynamically based on inputs
  useEffect(() => {
    // 1. Estimate Cost
    let basePrice = 1200;
    
    if (outfitType === 'gown') basePrice = 1800;
    else if (outfitType === 'bridal') basePrice = 4200;
    else if (outfitType === 'heritage') basePrice = 1600;
    else basePrice = 900; // suit

    let fabricMultiplier = 1.0;
    if (fabricGrade === 'silk') fabricMultiplier = 1.35;
    else if (fabricGrade === 'aso-oke') fabricMultiplier = 1.45;
    else if (fabricGrade === 'lace') fabricMultiplier = 1.25;

    // Slight premium for larger/complex structure drafts
    const sizingFactor = (bust + waist + hips) > 115 ? 150 : 0;
    
    const finalMin = Math.round(basePrice * fabricMultiplier + sizingFactor);
    const finalMax = Math.round((basePrice * fabricMultiplier + sizingFactor) * 1.25);
    setEstimatedCost(`$${finalMin.toLocaleString()} - $${finalMax.toLocaleString()}`);

    // 2. Identify Silhouette Form
    const bustToWaistRatio = bust / waist;
    const hipsToWaistRatio = hips / waist;
    const bustToHipsDiff = Math.abs(bust - hips);

    let detectedSilhouette = 'Elegant Column';
    let tip = 'For balanced column dimensions, we design asymmetrical draping lines and layered peplums to create theatrical structural volume.';

    if (bustToWaistRatio >= 1.28 && hipsToWaistRatio >= 1.28) {
      detectedSilhouette = 'Classic Hourglass';
      tip = 'To celebrate your hourglass ratios, our built-in internal corset bodice will support your upper core while tapering smoothly into the mermaid hem.';
    } else if (hips - bust > 2.5 && hipsToWaistRatio >= 1.25) {
      detectedSilhouette = 'Sleek A-Line (Pear)';
      tip = 'For gorgeous lower ratios, we recommend structured statement puff sleeves or pleated necklines to balance the overall focal architecture.';
    } else if (bust - hips > 2.5 && bustToWaistRatio >= 1.25) {
      detectedSilhouette = 'Inverted Structural Silhouette';
      tip = 'To balance broad upper proportions, we sculpt flared high-waisted cigarette trousers or tiered tulip skirts.';
    }

    setSilhouetteType(detectedSilhouette);
    setTailoringTip(tip);

  }, [outfitType, fabricGrade, bust, waist, hips, height]);

  const handleExportBlueprint = () => {
    onApplyBlueprint({
      outfitType,
      fabricChoice: fabricGrade === 'silk' ? 'Mulberry Silk' : fabricGrade === 'aso-oke' ? 'Handwoven Aso-Oke' : fabricGrade === 'lace' ? 'Gilded French Lace' : 'Italian Crepe',
      bust,
      waist,
      hips,
      height,
      estimatedCost
    });
  };

  return (
    <section id="estimator" className="py-24 bg-[#121212] text-white border-b border-[#c5a880]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.4em] text-[#c5a880] uppercase block mb-3 font-semibold">
            THE DIGITAL FITTING ROOM
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium mb-6">
            Interactive Silhouette <span className="italic font-light text-gold-gradient">Blueprint Form</span>
          </h2>
          <p className="font-sans text-sm text-gray-400 font-light leading-relaxed max-w-xl mx-auto">
            Design your baseline garment geometry below. Tweak fabric textures and core physical coordinates to visualize your custom tailor outline and cost estimate.
          </p>
          <div className="w-16 h-[1px] bg-[#c5a880] mx-auto mt-6" />
        </div>

        {/* Calculator Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white/[0.02] border border-white/5 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-sm">
          
          {/* Left Column: inputs (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Silhouette Category */}
            <div>
              <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#c5a880] mb-4 flex items-center gap-1.5">
                <Scissors size={14} /> 1. Select Blueprint Style
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'gown', name: 'Evening Gown', desc: 'Flowing & grand' },
                  { id: 'suit', name: 'Tailored Suit', desc: 'Sharp & clean' },
                  { id: 'heritage', name: 'Heritage Look', desc: 'Cultural Couture' },
                  { id: 'bridal', name: 'Bridal Gown', desc: 'Ethereal & royal' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setOutfitType(item.id)}
                    className={`p-4 rounded-xl text-left border transition-all duration-300 flex flex-col justify-between h-24 cursor-pointer ${
                      outfitType === item.id
                        ? 'bg-[#c5a880]/15 border-[#c5a880] text-white shadow-lg'
                        : 'bg-white/[0.01] border-white/5 hover:border-white/20 text-gray-400'
                    }`}
                  >
                    <span className={`text-[11px] font-sans font-semibold tracking-wider uppercase block ${outfitType === item.id ? 'text-[#c5a880]' : 'text-gray-300'}`}>
                      {item.name}
                    </span>
                    <span className="text-[10px] text-gray-500 font-light">
                      {item.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Fabric Quality */}
            <div>
              <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#c5a880] mb-4 flex items-center gap-1.5">
                <Layers size={14} /> 2. Select Fabric Core
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {[
                  { id: 'crepe', name: 'Italian Crepe', tag: 'Double weight' },
                  { id: 'silk', name: 'Mulberry Silk', tag: 'Luxury satin shine' },
                  { id: 'aso-oke', name: 'Handwoven Aso-Oke', tag: 'Metallic threads' },
                  { id: 'lace', name: 'Gilded French Lace', tag: 'Delicate corded' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setFabricGrade(item.id)}
                    className={`p-3.5 rounded-xl text-left border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                      fabricGrade === item.id
                        ? 'bg-[#c5a880]/15 border-[#c5a880] text-white'
                        : 'bg-white/[0.01] border-white/5 hover:border-white/20 text-gray-400'
                    }`}
                  >
                    <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-gray-300 block mb-0.5">
                      {item.name}
                    </span>
                    <span className="text-[9px] text-gray-500 font-light">
                      {item.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Body Measurements Sliders */}
            <div className="space-y-6">
              <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#c5a880] mb-2 flex items-center gap-1.5">
                <Ruler size={14} /> 3. Map Silhouette Dimensions (Inches)
              </label>

              {/* Sliders Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white/[0.01] border border-white/5 p-6 rounded-2xl">
                
                {/* Bust */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="text-gray-400">Bust Circumference</span>
                    <span className="text-[#c5a880] font-semibold">{bust} in</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="50"
                    value={bust}
                    onChange={(e) => setBust(parseInt(e.target.value))}
                    className="w-full accent-[#c5a880] h-1 bg-white/10 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-gray-600 font-sans">
                    <span>30"</span>
                    <span>50"</span>
                  </div>
                </div>

                {/* Waist */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="text-gray-400">Natural Waistline</span>
                    <span className="text-[#c5a880] font-semibold">{waist} in</span>
                  </div>
                  <input
                    type="range"
                    min="22"
                    max="45"
                    value={waist}
                    onChange={(e) => setWaist(parseInt(e.target.value))}
                    className="w-full accent-[#c5a880] h-1 bg-white/10 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-gray-600 font-sans">
                    <span>22"</span>
                    <span>45"</span>
                  </div>
                </div>

                {/* Hips */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="text-gray-400">High Hips Curve</span>
                    <span className="text-[#c5a880] font-semibold">{hips} in</span>
                  </div>
                  <input
                    type="range"
                    min="32"
                    max="55"
                    value={hips}
                    onChange={(e) => setHips(parseInt(e.target.value))}
                    className="w-full accent-[#c5a880] h-1 bg-white/10 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-gray-600 font-sans">
                    <span>32"</span>
                    <span>55"</span>
                  </div>
                </div>

                {/* Height */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="text-gray-400">Full Stature Height</span>
                    <span className="text-[#c5a880] font-semibold">
                      {Math.floor(height / 12)}'{height % 12}" ({height} in)
                    </span>
                  </div>
                  <input
                    type="range"
                    min="58"
                    max="78"
                    value={height}
                    onChange={(e) => setHeight(parseInt(e.target.value))}
                    className="w-full accent-[#c5a880] h-1 bg-white/10 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-gray-600 font-sans">
                    <span>4'10"</span>
                    <span>6'6"</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Visual output report (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-[#c5a880]/15 bg-[#161616] p-6 sm:p-8 rounded-2xl relative overflow-hidden">
            
            {/* Background design accents */}
            <div className="absolute top-0 right-0 w-24 h-24 border-r border-t border-[#c5a880]/10 rounded-tr-xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-24 h-24 border-l border-b border-[#c5a880]/10 rounded-bl-xl pointer-events-none" />

            {/* Estimator Head */}
            <div>
              <div className="flex items-center gap-1 bg-[#c5a880]/15 border border-[#c5a880]/20 text-[#c5a880] text-[10px] font-sans uppercase font-medium tracking-widest py-1 px-3.5 rounded-full w-max mb-6">
                <Sparkles size={11} /> Atelier Live Feed
              </div>

              {/* Dynamic Cost Projection */}
              <div className="space-y-1 mb-8">
                <span className="text-[10px] text-gray-500 font-sans uppercase tracking-[0.2em] block">Estimated Commission Range</span>
                <span className="text-3xl sm:text-4xl font-sans text-[#c5a880] font-semibold tracking-tight">{estimatedCost}</span>
                <span className="block text-[10px] text-gray-400 font-sans font-light italic">Estimate based on atelier hourly sewing &amp; raw textiles base.</span>
              </div>

              {/* Dynamic Silhouette Recognition */}
              <div className="border-t border-white/5 pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-sans uppercase tracking-widest">Identified Form Outline</span>
                  <span className="font-serif text-sm text-white italic border-b border-[#c5a880]/30 pb-0.5">{silhouetteType}</span>
                </div>

                {/* Designer Advice Quote box */}
                <div className="bg-white/[0.02] border-l-2 border-[#c5a880] p-4 rounded-r-xl">
                  <span className="block text-[9px] text-[#c5a880] font-sans font-semibold tracking-widest uppercase mb-1">Tailor Insight from NGO</span>
                  <p className="font-sans text-xs text-gray-300 font-light leading-relaxed italic">
                    "{tailoringTip}"
                  </p>
                </div>
              </div>
            </div>

            {/* Call to action: Send blueprint to checkout schedule */}
            <div className="mt-8 pt-6 border-t border-white/5 space-y-3">
              <button
                onClick={handleExportBlueprint}
                className="w-full py-4 bg-gradient-to-r from-[#dfc7a7] to-[#c5a880] text-[#121212] font-sans text-xs tracking-[0.2em] uppercase font-semibold rounded-lg shadow-xl hover:shadow-2xl hover:shadow-[#c5a880]/15 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                id="apply-blueprint-btn"
              >
                Port Blueprint To Schedule <ArrowRight size={14} />
              </button>
              <p className="text-[10px] text-center text-gray-500 font-sans font-light">
                *Exporting this maps your measurements to our consult schedule form. No commitment required.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
