/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, ChevronDown, ChevronUp, Quote, Send, Sparkles } from 'lucide-react';
import { Review, FAQItem } from '../types';
import { FAQS } from '../data';

interface ReviewsProps {
  reviews: Review[];
  onAddReview: (reviewData: Omit<Review, 'id' | 'date'>) => void;
}

export default function Reviews({ reviews, onAddReview }: ReviewsProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  
  // Custom Review Form State
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) {
      alert('Please fill out your Name and Comment to submit a review.');
      return;
    }

    onAddReview({
      name: newName,
      role: newRole || 'Luxury Client',
      rating: newRating,
      comment: newComment
    });

    setReviewSuccess(true);
    setNewName('');
    setNewRole('');
    setNewRating(5);
    setNewComment('');

    setTimeout(() => {
      setReviewSuccess(false);
    }, 5000);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="reviews" className="py-24 bg-[#121212] text-white border-b border-[#c5a880]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Two-Column Layout: Reviews (Left) & FAQs (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          
          {/* Left Column: Testimonials & Review Form */}
          <div className="space-y-12">
            <div>
              <span className="text-xs font-sans tracking-[0.4em] text-[#c5a880] uppercase block mb-3 font-semibold">
                CLIENT DIALOGUE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-4">
                Atelier Testimonials
              </h2>
              <div className="w-12 h-[1px] bg-[#c5a880] mb-8" />
              
              {/* Reviews Scrollbox */}
              <div className="space-y-6 max-h-[420px] overflow-y-auto pr-2">
                {reviews.map((rev) => (
                  <div 
                    key={rev.id} 
                    className="p-6 bg-white/[0.01] border border-white/5 rounded-2xl relative space-y-4 hover:border-[#c5a880]/20 transition-all duration-300"
                  >
                    <Quote className="absolute top-4 right-4 text-[#c5a880]/10 w-10 h-10 stroke-[1.5]" />
                    
                    {/* Stars */}
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          className={i < rev.rating ? 'fill-[#c5a880] text-[#c5a880]' : 'text-gray-600'} 
                        />
                      ))}
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-gray-300 font-light leading-relaxed italic">
                      "{rev.comment}"
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div>
                        <span className="block font-serif text-sm text-[#c5a880] font-medium">{rev.name}</span>
                        <span className="text-[10px] text-gray-500 font-sans tracking-widest uppercase">{rev.role}</span>
                      </div>
                      <span className="text-[10px] text-gray-500 font-sans">{rev.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Write a review form */}
            <div className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl space-y-4">
              <h3 className="font-serif text-lg text-[#c5a880] flex items-center gap-1.5 font-medium">
                <Sparkles size={16} /> Leave Your Atelier Story
              </h3>
              
              {reviewSuccess && (
                <div className="p-3 bg-emerald-500/15 border border-emerald-500/20 text-emerald-300 text-xs rounded-lg animate-fade-in-up">
                  Thank you! Your words have been woven into our legacy testimonials wall.
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 uppercase tracking-wider mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Florence Pugh"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="w-full px-3 py-2 bg-white/[0.02] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#c5a880] text-xs font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 uppercase tracking-wider mb-1.5">Your Distinction / Role</label>
                    <input
                      type="text"
                      placeholder="e.g. Met Gala Attendee"
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      className="w-full px-3 py-2 bg-white/[0.02] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#c5a880] text-xs font-sans"
                    />
                  </div>
                </div>

                {/* Star rating selector */}
                <div>
                  <label className="block text-gray-400 uppercase tracking-wider mb-1.5">Rating</label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="p-1 text-gray-400 hover:text-[#c5a880] transition-colors cursor-pointer"
                      >
                        <Star size={18} className={star <= newRating ? 'fill-[#c5a880] text-[#c5a880]' : 'text-gray-600'} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 uppercase tracking-wider mb-1.5">Review Comment *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Describe your design, fitting experience, and overall structural perfection..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white/[0.02] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#c5a880] resize-none text-xs font-sans leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-[#dfc7a7] to-[#c5a880] text-[#121212] tracking-widest uppercase font-semibold rounded-md hover:opacity-90 transition-opacity flex items-center gap-1.5 text-[10px] cursor-pointer"
                >
                  Submit Testimonial <Send size={10} />
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: FAQ Accordion */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-sans tracking-[0.4em] text-[#c5a880] uppercase block mb-3 font-semibold">
                SERVICE BLUEPRINT
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-4">
                Atelier Inquiries
              </h2>
              <div className="w-12 h-[1px] bg-[#c5a880] mb-8" />

              {/* FAQ Accordion List */}
              <div className="space-y-4">
                {FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div 
                      key={faq.id} 
                      className="border border-white/5 rounded-xl bg-white/[0.01] overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full py-5 px-6 flex items-center justify-between text-left focus:outline-none hover:bg-white/[0.01]"
                        id={`faq-btn-${faq.id}`}
                      >
                        <span className="font-serif text-base sm:text-lg text-white group-hover:text-[#c5a880] transition-colors">
                          {faq.question}
                        </span>
                        {isOpen ? (
                          <ChevronUp size={16} className="text-[#c5a880] shrink-0 ml-4" />
                        ) : (
                          <ChevronDown size={16} className="text-gray-400 shrink-0 ml-4" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-5 border-t border-white/5 pt-3 animate-fade-in-up">
                          <p className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct Studio Hours & Details panel */}
            <div className="p-6 bg-gradient-to-tr from-[#161616] to-[#1e1e1e] border border-[#c5a880]/15 rounded-2xl space-y-4 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#c5a880]/5 blur-xl" />
              
              <h4 className="font-serif text-lg text-[#c5a880] font-medium uppercase tracking-wider">Atelier Working Hours</h4>
              <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                We accept walk-in clients for minor fittings on weekends, but strongly advise reserving an online slot to secure an uninterrupted private designer mapping hour.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/5 text-xs font-sans">
                <div>
                  <span className="block text-gray-500 uppercase tracking-wider text-[9px]">Mon - Fri</span>
                  <span className="text-gray-200">09:00 AM - 07:00 PM</span>
                </div>
                <div>
                  <span className="block text-gray-500 uppercase tracking-wider text-[9px]">Saturday</span>
                  <span className="text-gray-200">10:00 AM - 04:00 PM</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
