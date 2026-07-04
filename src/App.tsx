/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, X, Sparkles, Scissors, Trash2, Calendar, ArrowRight } from 'lucide-react';

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Collections from './components/Collections';
import BespokeCalculator from './components/BespokeCalculator';
import AppointmentForm from './components/AppointmentForm';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

import { Booking, CollectionItem, Review } from './types';
import { COLLECTIONS, REVIEWS } from './data';

export default function App() {
  // 1. Local Storage Persistent States
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  // 2. UI Control States
  const [isFavoritesDrawerOpen, setIsFavoritesDrawerOpen] = useState(false);
  const [importedBlueprint, setImportedBlueprint] = useState<{
    outfitType: string;
    fabricChoice: string;
    bust: number;
    waist: number;
    hips: number;
    height: number;
    estimatedCost: string;
  } | null>(null);

  // Load from localStorage on Mount
  useEffect(() => {
    const savedFavs = localStorage.getItem('ngo_favorites');
    if (savedFavs) setFavorites(JSON.parse(savedFavs));

    const savedBookings = localStorage.getItem('ngo_bookings');
    if (savedBookings) setBookings(JSON.parse(savedBookings));

    const savedReviews = localStorage.getItem('ngo_reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    } else {
      // Seed with initial reviews
      setReviews(REVIEWS);
    }
  }, []);

  // Save to localStorage when state updates
  const updateFavorites = (newFavs: string[]) => {
    setFavorites(newFavs);
    localStorage.setItem('ngo_favorites', JSON.stringify(newFavs));
  };

  const handleToggleFavorite = (id: string) => {
    const isAlreadyFav = favorites.includes(id);
    if (isAlreadyFav) {
      updateFavorites(favorites.filter(favId => favId !== id));
    } else {
      updateFavorites([...favorites, id]);
    }
  };

  const handleAddBooking = (bookingData: Omit<Booking, 'id' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: `booking-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('ngo_bookings', JSON.stringify(updatedBookings));
  };

  const handleCancelBooking = (id: string) => {
    const updatedBookings = bookings.filter(b => b.id !== id);
    setBookings(updatedBookings);
    localStorage.setItem('ngo_bookings', JSON.stringify(updatedBookings));
  };

  const handleAddReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
    };
    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('ngo_reviews', JSON.stringify(updatedReviews));
  };

  // Bridge fitting calculator to appointment form
  const handleApplyBlueprint = (blueprintData: typeof importedBlueprint) => {
    setImportedBlueprint(blueprintData);
    
    // Smooth scroll to scheduling form
    const bookingSection = document.getElementById('appointment');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Bridge direct lookbook inquiry to appointment form
  const handleInquirePiece = (item: CollectionItem) => {
    setImportedBlueprint({
      outfitType: item.category,
      fabricChoice: item.fabricOptions[0] || 'Premium Chiffon Silk',
      bust: 36, // default base fitting guidelines
      waist: 28,
      hips: 38,
      height: 65,
      estimatedCost: item.priceEstimate
    });

    const bookingSection = document.getElementById('appointment');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreCollections = () => {
    const collectionSection = document.getElementById('collections');
    if (collectionSection) {
      collectionSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookConsultation = () => {
    const bookingSection = document.getElementById('appointment');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Get active bookmarked collection objects
  const favoritedCollectionItems = COLLECTIONS.filter(item => favorites.includes(item.id));

  return (
    <div className="min-h-screen bg-[#121212] text-white selection:bg-[#c5a880] selection:text-[#121212]">
      
      {/* Header */}
      <Header 
        favoritesCount={favorites.length}
        onViewFavorites={() => setIsFavoritesDrawerOpen(true)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
      />

      {/* Main Content */}
      <main>
        
        {/* Hero Banner Section */}
        <Hero 
          onExploreCollections={handleExploreCollections} 
          onBookConsultation={handleBookConsultation} 
        />

        {/* Brand Atelier Profile */}
        <About />

        {/* Lookbook / Portfolio Grid */}
        <Collections 
          favoriteIds={favorites}
          onToggleFavorite={handleToggleFavorite}
          onInquirePiece={handleInquirePiece}
        />

        {/* Bespoke Interactive Size Estimator */}
        <BespokeCalculator 
          onApplyBlueprint={handleApplyBlueprint} 
        />

        {/* Schedule Consultation Form */}
        <AppointmentForm 
          importedBlueprint={importedBlueprint}
          onClearBlueprint={() => setImportedBlueprint(null)}
          onSubmitBooking={handleAddBooking}
        />

        {/* Reviews Panel & FAQs */}
        <Reviews 
          reviews={reviews} 
          onAddReview={handleAddReview} 
        />

      </main>

      {/* Footer & Map Blueprint */}
      <Footer />

      {/* Slide-out Drawer for Saved Lookbook Pieces */}
      <AnimatePresence>
        {isFavoritesDrawerOpen && (
          <div className="fixed inset-0 z-[100] overflow-hidden" id="favorites-drawer-root">
            {/* Overlay background */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-xs"
              onClick={() => setIsFavoritesDrawerOpen(false)}
            />

            {/* Panel slider container */}
            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-screen max-w-md bg-[#181818] border-l border-[#c5a880]/15 shadow-2xl flex flex-col justify-between"
              >
                
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="text-[#c5a880] fill-current" size={18} />
                    <h3 className="font-serif text-xl font-medium text-white uppercase tracking-wider">Your Lookbook Shelf</h3>
                  </div>
                  <button 
                    onClick={() => setIsFavoritesDrawerOpen(false)}
                    className="p-1 text-gray-400 hover:text-white rounded-full border border-white/10 hover:border-white/25"
                    id="close-favorites-drawer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Content List scrollable */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {favoritedCollectionItems.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20 text-gray-400 font-sans">
                      <div className="w-12 h-12 rounded-full border border-white/5 bg-white/[0.02] flex items-center justify-center text-gray-500">
                        <Heart size={20} />
                      </div>
                      <p className="text-sm font-light">Your lookbook shelf is empty.</p>
                      <button
                        onClick={() => {
                          setIsFavoritesDrawerOpen(false);
                          handleExploreCollections();
                        }}
                        className="text-xs text-[#c5a880] hover:underline uppercase tracking-widest font-semibold flex items-center gap-1.5"
                      >
                        Browse Creations <ArrowRight size={12} />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest block mb-2">
                        {favoritedCollectionItems.length} Piece{favoritedCollectionItems.length > 1 ? 's' : ''} Saved For Fitting Review
                      </p>
                      
                      {favoritedCollectionItems.map((item) => (
                        <div 
                          key={item.id} 
                          className="flex gap-4 p-3 bg-white/[0.01] border border-white/5 rounded-xl hover:border-[#c5a880]/15 transition-colors group"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-16 h-20 object-cover object-top rounded-lg bg-black shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 flex flex-col justify-between text-left">
                            <div>
                              <h4 className="font-serif text-sm font-medium text-white group-hover:text-[#c5a880] transition-colors line-clamp-1">{item.title}</h4>
                              <span className="text-[10px] text-[#c5a880]/80 font-sans tracking-wide capitalize">{item.category} selection</span>
                            </div>
                            
                            <div className="flex items-center justify-between pt-2">
                              <span className="text-xs font-sans text-gray-400 font-medium">{item.priceEstimate}</span>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleInquirePiece(item)}
                                  className="text-[10px] font-sans font-semibold text-[#c5a880] hover:underline uppercase tracking-wider cursor-pointer"
                                  title="Add to consultation form"
                                >
                                  Inquire
                                </button>
                                <button
                                  onClick={() => handleToggleFavorite(item.id)}
                                  className="text-gray-500 hover:text-rose-400 cursor-pointer"
                                  title="Remove from favorites"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Drawer CTA */}
                {favoritedCollectionItems.length > 0 && (
                  <div className="p-6 border-t border-white/5 bg-white/[0.01] space-y-3">
                    <button
                      onClick={() => {
                        // Consolidate all bookmarked details into consultation notes
                        const itemsList = favoritedCollectionItems.map(item => item.title).join(', ');
                        setImportedBlueprint({
                          outfitType: favoritedCollectionItems[0].category,
                          fabricChoice: favoritedCollectionItems[0].fabricOptions[0],
                          bust: 36,
                          waist: 28,
                          hips: 38,
                          height: 65,
                          estimatedCost: `Multiple items: [${itemsList}]`
                        });
                        setIsFavoritesDrawerOpen(false);
                        
                        const bookingSection = document.getElementById('appointment');
                        if (bookingSection) {
                          bookingSection.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="w-full py-3.5 bg-[#c5a880] hover:bg-[#a8895f] text-[#121212] font-sans text-xs tracking-widest uppercase font-semibold rounded-lg shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                      id="drawer-inquire-all-btn"
                    >
                      <Sparkles size={14} /> Inquire All Saved Pieces
                    </button>
                    <p className="text-[9px] text-gray-500 text-center font-sans">
                      This will load your lookbook shelf list into your active consultation styling brief.
                    </p>
                  </div>
                )}

              </motion.div>
            </div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
