/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Scissors, Heart, CalendarDays, Menu, X, ArrowRight } from 'lucide-react';
import { Booking, CollectionItem } from '../types';

interface HeaderProps {
  favoritesCount: number;
  onViewFavorites: () => void;
  bookings: Booking[];
  onCancelBooking: (id: string) => void;
}

export default function Header({ favoritesCount, onViewFavorites, bookings, onCancelBooking }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingsDropdownOpen, setIsBookingsDropdownOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#121212]/95 backdrop-blur-md border-b border-[#c5a880]/10 text-white">
      {/* Top Banner */}
      <div className="bg-[#c5a880] text-[#121212] py-2 px-4 text-center text-xs font-sans tracking-widest uppercase font-medium">
        Bespoke Consultations Open for Autumn/Winter 2026 • Complimentary Worldwide Shipping
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center gap-2 cursor-pointer group"
            id="brand-logo"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#dfc7a7] to-[#c5a880] flex items-center justify-center text-[#121212] transition-transform duration-500 group-hover:rotate-180">
              <Scissors size={18} className="stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wide uppercase leading-none">
                stitches
              </span>
              <span className="font-sans text-[10px] tracking-[0.4em] text-[#c5a880] uppercase ml-1">
                by NGO
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-sans tracking-widest uppercase text-gray-300">
            <button 
              onClick={() => scrollToSection('about')} 
              className="hover:text-[#c5a880] transition-colors duration-300 font-medium py-2"
              id="nav-about"
            >
              The Atelier
            </button>
            <button 
              onClick={() => scrollToSection('collections')} 
              className="hover:text-[#c5a880] transition-colors duration-300 font-medium py-2"
              id="nav-collections"
            >
              Collections
            </button>
            <button 
              onClick={() => scrollToSection('estimator')} 
              className="hover:text-[#c5a880] transition-colors duration-300 font-medium py-2"
              id="nav-estimator"
            >
              Bespoke Fitting
            </button>
            <button 
              onClick={() => scrollToSection('appointment')} 
              className="hover:text-[#c5a880] transition-colors duration-300 font-medium py-2"
              id="nav-booking"
            >
              Book Studio
            </button>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-4">
            
            {/* Favorites Icon */}
            <button
              onClick={onViewFavorites}
              className="relative p-2 text-gray-300 hover:text-[#c5a880] transition-colors duration-300 rounded-full hover:bg-white/5"
              title="Saved Creations"
              id="header-favorites-btn"
            >
              <Heart size={20} className={favoritesCount > 0 ? 'fill-[#c5a880] text-[#c5a880]' : ''} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#c5a880] text-[#121212] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Bookings Tracker */}
            <div className="relative">
              <button
                onClick={() => setIsBookingsDropdownOpen(!isBookingsDropdownOpen)}
                className="relative p-2 text-gray-300 hover:text-[#c5a880] transition-colors duration-300 rounded-full hover:bg-white/5"
                title="Your Consultations"
                id="header-bookings-btn"
              >
                <CalendarDays size={20} className={bookings.length > 0 ? 'text-[#c5a880]' : ''} />
                {bookings.length > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-400 rounded-full" />
                )}
              </button>

              {/* Bookings Dropdown Panel */}
              {isBookingsDropdownOpen && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-[#181818] border border-[#c5a880]/20 rounded-xl shadow-2xl p-4 z-50 text-left animate-fade-in-up">
                  <div className="flex items-center justify-between border-b border-[#c5a880]/15 pb-2 mb-3">
                    <h4 className="font-serif text-lg text-[#c5a880] font-medium uppercase tracking-wider">Your Consultations</h4>
                    <button 
                      onClick={() => setIsBookingsDropdownOpen(false)}
                      className="text-gray-400 hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {bookings.length === 0 ? (
                    <div className="py-6 text-center text-gray-400 text-sm font-sans">
                      <p>No active design consultations.</p>
                      <button
                        onClick={() => {
                          scrollToSection('appointment');
                          setIsBookingsDropdownOpen(false);
                        }}
                        className="mt-3 text-xs text-[#c5a880] hover:underline uppercase tracking-widest inline-flex items-center gap-1 font-medium"
                      >
                        Schedule Now <ArrowRight size={12} />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                      {bookings.map((booking) => (
                        <div key={booking.id} className="p-3 bg-white/5 rounded-lg border border-white/5 flex flex-col justify-between text-xs">
                          <div>
                            <div className="flex justify-between font-medium text-white mb-1">
                              <span className="capitalize text-gray-200">{booking.consultationType} Session</span>
                              <span className="text-[#c5a880]">{booking.timeSlot}</span>
                            </div>
                            <div className="text-gray-400 mb-1">
                              Date: {new Date(booking.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                            </div>
                            {booking.fabricChoice && (
                              <div className="text-[#c5a880]/80">Fabric: {booking.fabricChoice}</div>
                            )}
                          </div>
                          <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/5">
                            <span className="text-[10px] text-gray-500 uppercase tracking-widest">Confirmed ✓</span>
                            <button
                              onClick={() => onCancelBooking(booking.id)}
                              className="text-rose-400 hover:text-rose-300 hover:underline text-[10px] uppercase tracking-wider font-medium"
                            >
                              Cancel Appointment
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white rounded-full hover:bg-white/5"
              id="mobile-menu-btn"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#121212] border-t border-[#c5a880]/10 py-6 px-4 space-y-4 animate-fade-in-up">
          <button
            onClick={() => scrollToSection('about')}
            className="block w-full text-left font-sans text-base uppercase tracking-widest text-gray-300 hover:text-[#c5a880] py-2 px-3 hover:bg-white/5 rounded-lg"
          >
            The Atelier
          </button>
          <button
            onClick={() => scrollToSection('collections')}
            className="block w-full text-left font-sans text-base uppercase tracking-widest text-gray-300 hover:text-[#c5a880] py-2 px-3 hover:bg-white/5 rounded-lg"
          >
            Collections
          </button>
          <button
            onClick={() => scrollToSection('estimator')}
            className="block w-full text-left font-sans text-base uppercase tracking-widest text-gray-300 hover:text-[#c5a880] py-2 px-3 hover:bg-white/5 rounded-lg"
          >
            Bespoke Fitting
          </button>
          <button
            onClick={() => scrollToSection('appointment')}
            className="block w-full text-left font-sans text-base uppercase tracking-widest text-gray-300 hover:text-[#c5a880] py-2 px-3 hover:bg-white/5 rounded-lg"
          >
            Book Studio
          </button>
        </div>
      )}
    </header>
  );
}
