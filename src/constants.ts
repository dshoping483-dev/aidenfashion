import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'ESSENTIAL OVERSIZED HOODIE',
    price: 185,
    category: 'Hoodies',
    images: [
      '/src/assets/images/hero_fashion_editorial_1779208401725.png',
    ],
    colors: ['Onyx Black', 'Stone Gray', 'Bone White'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A heavyweight, structured hoodie engineered for a perfect oversized fit. Crafted from 480GSM loopback cotton jersey.',
    isNew: true,
    isBestSeller: true,
    reviews: { rating: 4.9, count: 124 },
    features: ['480GSM Cotton', 'Boxy Fit', 'Drop Shoulder', 'Made in Portugal'],
  },
  {
    id: '2',
    name: 'ARCHIVE GRAPHIC T-SHIRT',
    price: 85,
    category: 'T-Shirts',
    images: [
       '/src/assets/images/lifestyle_streetwear_premium_1779208435134.png',
    ],
    colors: ['Vintage Black', 'Washed Grey'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Signature graphic tee with a relaxed silhouette. Pre-shrunk for a vintage feel and lasting fit.',
    isNew: true,
    reviews: { rating: 4.8, count: 86 },
    features: ['280GSM Cotton', 'Relaxed Fit', 'Screen Print', 'Reinforced Neckline'],
  },
  {
    id: '3',
    name: 'AETHER RUNNER V1',
    price: 420,
    category: 'Sneakers',
    images: [
      '/src/assets/images/collection_sneakers_luxury_1779208418187.png',
    ],
    colors: ['Titanium', 'Desert'],
    sizes: ['40', '41', '42', '43', '44', '45'],
    description: 'Technical runner silhouette featuring premium Italian calf leather and breathable mesh overlays. Custom Vibram sole.',
    isBestSeller: true,
    reviews: { rating: 5.0, count: 42 },
    features: ['Calf Leather', 'Vibram Sole', 'Handmade in Italy', 'Memory Foam Insole'],
  },
  {
    id: '4',
    name: 'CARGO 24 PANT',
    price: 245,
    category: 'Pants',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop',
    ],
    colors: ['Olive', 'Midnight'],
    sizes: ['28', '30', '32', '34', '36'],
    description: 'Utility-focused cargo pants with multiple tactical pockets and adjustable hardware at the cuffs.',
    isNew: true,
    reviews: { rating: 4.7, count: 58 },
    features: ['Nylon Ripstop', 'Water Resistant', 'Articulated Knees', 'Metal Hardware'],
  }
];

export const CATEGORIES = ['All', 'Hoodies', 'T-Shirts', 'Pants', 'Sneakers', 'Accessories'];
