import { Product, Category } from '../types';

export const categories: Category[] = [
  { id: '1', name: 'Candles', slug: 'candles' },
  { id: '2', name: 'Home Decor', slug: 'home-decor' },
  { id: '3', name: 'Stationery', slug: 'stationery' },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Midnight Jasmine Soy Candle',
    description: 'Hand-poured soy wax candle with notes of jasmine, ylang-ylang, and musk. Elegant glass jar with a minimalist label.',
    price: 32.00,
    category: 'candles',
    images: ['https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=800'],
    variants: [
      { id: 'v1', name: 'Size', options: ['8oz', '16oz'] }
    ],
    featured: true
  },
  {
    id: 'p2',
    name: 'Handcrafted Ceramic Vase',
    description: 'A unique, textured ceramic vase in a soft sand hue. Perfect for dried botanicals or as a standalone art piece.',
    price: 58.00,
    category: 'home-decor',
    images: ['https://images.unsplash.com/photo-1578500484722-269389332e9d?auto=format&fit=crop&q=80&w=800'],
    variants: [
      { id: 'v2', name: 'Color', options: ['Sand', 'Stone'] }
    ],
    featured: true
  },
  {
    id: 'p3',
    name: 'Linen Bound Daily Journal',
    description: 'Luxurious linen-covered journal with ivory acid-free paper. Lay-flat binding for a seamless writing experience.',
    price: 24.00,
    category: 'stationery',
    images: ['https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=800'],
    variants: [
      { id: 'v3', name: 'Color', options: ['Sage', 'Oatmeal', 'Slate'] }
    ],
    featured: false
  },
  {
    id: 'p4',
    name: 'Woven Cotton Throw Blanket',
    description: 'Soft, breathable cotton throw with a subtle herringbone pattern and delicate fringe detail.',
    price: 85.00,
    category: 'home-decor',
    images: ['https://images.unsplash.com/photo-1511406361295-0a5ff814c0ad?auto=format&fit=crop&q=80&w=800'],
    variants: [],
    featured: false
  },
  {
    id: 'p5',
    name: 'Minimalist Brass Bookmark',
    description: 'Elegant brass bookmark designed to last a lifetime. A perfect gift for the discerning reader.',
    price: 18.00,
    category: 'stationery',
    images: ['https://images.unsplash.com/photo-1544822681-39f5bb4a03c5?auto=format&fit=crop&q=80&w=800'],
    variants: [],
    featured: true
  }
];
