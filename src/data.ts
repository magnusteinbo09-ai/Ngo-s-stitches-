/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CollectionItem, Review, FAQItem } from './types';

// Let's import the actual asset paths we generated
export const ASSETS = {
  heroBanner: '/src/assets/images/ngo_hero_banner_1783164323312.jpg',
  heritageLook: '/src/assets/images/collection_heritage_1783164336131.jpg',
  auraLook: '/src/assets/images/collection_aura_1783164348743.jpg',
  designerNgo: '/src/assets/images/designer_ngo_1783164362580.jpg',
};

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'empress-gown',
    title: 'The Empress Emerald Gown',
    category: 'couture',
    description: 'A striking structural masterpiece sculpted from premium heavy silk. Featuring an asymmetrical draped neckline and a dramatic structured cathedral train, engineered to command attention.',
    priceEstimate: '$2,400 - $3,200',
    image: ASSETS.heroBanner,
    details: [
      'Sculptural boned bodice with integrated premium corset support',
      'Asymmetrical architectural pleated collar and waist detailing',
      '100% heavy Italian mulberry silk satin lining',
      'Hand-finished blind hems and invisible gold-plated closure'
    ],
    fabricOptions: ['Mulberry Silk Satin', 'Heavyweight Crepe', 'Duchess Satin', 'Silk Mikado']
  },
  {
    id: 'heritage-draped',
    title: 'Modern Ancestry Gilded Gown',
    category: 'heritage',
    description: 'A grand celebration of heritage meeting contemporary luxury. Intricately beaded gold embroidery overlays rich handwoven structural textiles, blending deep heritage with architectural drama.',
    priceEstimate: '$1,800 - $2,600',
    image: ASSETS.heritageLook,
    details: [
      'Genuine handwoven premium luxury textile panels',
      'Custom metallic gold thread hand embroidery and glass beadwork',
      'Reinforced structured silhouette with structured puff shoulder feature',
      'Comfort-breathable luxury inner lining'
    ],
    fabricOptions: ['Handwoven Aso-Oke', 'Premium Ankara Brocade', 'Gilded French Lace', 'Brocade Organza']
  },
  {
    id: 'aura-pantsuit',
    title: 'The Aura Alabaster Pantsuit',
    category: 'rtw',
    description: 'A breathtaking ready-to-wear option featuring sharp, minimalist tailoring. Sleek ivory fabrication paired with geometric panels of custom gilded gold jacquard, designed for the modern trailblazer.',
    priceEstimate: '$950 - $1,350',
    image: ASSETS.auraLook,
    details: [
      'Precision double-breasted structure with strong padded shoulders',
      'Sleek cigarette pants with structural pleating and hidden side pockets',
      'Contrast lapels highlighted with custom hand-sourced gold jacquard',
      'Breathable stretch silk lining for maximum mobility and poise'
    ],
    fabricOptions: ['Premium Italian Wool Crepe', 'Silk Brocade', 'Textured Linen Blend', 'Heavyweight Viscose']
  },
  {
    id: 'gilded-bloom-bridal',
    title: 'Auriella Ivory Bridal Gown',
    category: 'bridal',
    description: 'A bespoke bridal fantasy featuring thousands of hand-appliqued 3D silk petals. Cascading tulle blends seamlessly with a structured core to create an ethereal mermaid silhouette.',
    priceEstimate: '$4,500 - $6,500',
    image: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&q=80&w=600',
    details: [
      'Individually hand-crafted 3D organza and silk petals',
      'Ethereal layered silk tulle train extending 2.5 meters',
      'Semi-sheer illusion back with hand-stitched pearl buttons',
      'Custom measurement-to-order tailored luxury corset'
    ],
    fabricOptions: ['French Chantilly Lace', 'Ethereal Silk Tulle', 'Silk Organza', 'Mikado Bridal Silk']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Chioma Nwachukwu',
    role: 'Art Director & Bride',
    rating: 5,
    comment: 'NGO is an absolute magician. My wedding gown was more than an outfit; it was a structural sculpture that fit me like a second skin. The handwoven heritage details had guests gasping in absolute awe all night.',
    date: 'June 2026'
  },
  {
    id: 'rev-2',
    name: 'Amina Bello',
    role: 'Corporate Executive',
    rating: 5,
    comment: 'The Aura Alabaster Suit is easily the finest piece of tailoring in my wardrobe. Stitches by NGO understands how to make garments that empower women. The fit is immaculate, and the subtle gold jacquard screams luxury.',
    date: 'May 2026'
  },
  {
    id: 'rev-3',
    name: 'Kofi Mensah',
    role: 'Gala Host & Producer',
    rating: 5,
    comment: 'I commissioned a bespoke heritage coat for a red carpet event. NGO’s attention to detail, precision measurements, and choice of luxury materials were incredibly premium. The finest bespoke fashion experience!',
    date: 'April 2026'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How does the bespoke booking process work?',
    answer: 'The process starts with a virtual or in-person design consultation. We discuss your inspiration, fabric choices, and silhouette. Then, we take 24 precise body measurements. Following this, we hold a mid-way muslin fitting before completing your final masterpiece in our atelier.'
  },
  {
    id: 'faq-2',
    question: 'Can I provide my own heirloom or traditional fabrics?',
    answer: 'Yes! Stitches by NGO specializes in modernizing traditional fabrics like heirloom lace, Aso-Oke, and premium Ankara. During your consultation, we will inspect the fabric structural integrity to ensure it works with your desired design.'
  },
  {
    id: 'faq-3',
    question: 'What is the standard lead time for a custom commission?',
    answer: 'Bespoke Eveningwear and Ready-to-Wear typically require 4 to 6 weeks. Custom Bridal gowns require 3 to 6 months to allow for hand-embroidery and intensive hand-detailing. If you have an urgent event, expedited commissions may be available upon inquiry.'
  },
  {
    id: 'faq-4',
    question: 'Do you offer international shipping and remote fitting?',
    answer: 'We serve an elite global clientele. For remote clients, we host live virtual consultations guiding you or your local tailor step-by-step through our virtual measurements list, and ship fully insured worldwide.'
  }
];
