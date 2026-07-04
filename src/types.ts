/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CollectionItem {
  id: string;
  title: string;
  category: 'couture' | 'rtw' | 'bridal' | 'heritage';
  description: string;
  priceEstimate: string;
  image: string;
  details: string[];
  fabricOptions: string[];
}

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Booking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  consultationType: 'virtual' | 'studio' | 'fitting';
  date: string;
  timeSlot: string;
  fabricChoice?: string;
  notes: string;
  measurements?: {
    bust?: number;
    waist?: number;
    hips?: number;
    height?: number;
  };
  createdAt: string;
}
