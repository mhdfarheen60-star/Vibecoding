'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { products, categories } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { toggleWishlist, isInWishlist } = useCart();

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 border-b border-secondary pb-8">
        <h1 className="text-4xl font-serif mb-4 md:mb-0">Shop All</h1>
        <div className="flex gap-8 overflow-x-auto pb-2 w-full md:w-auto">
          <button
            onClick={() => setActiveCategory('all')}
            className={`text-xs uppercase tracking-widest whitespace-nowrap ${activeCategory === 'all' ? 'text-accent font-bold' : 'text-gray-400 hover:text-accent'}`}
          >
            All Items
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.slug)}
              className={`text-xs uppercase tracking-widest whitespace-nowrap ${activeCategory === cat.slug ? 'text-accent font-bold' : 'text-gray-400 hover:text-accent'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {filteredProducts.map((product) => (
          <div key={product.id} className="group">
            <div className="relative overflow-hidden aspect-[4/5] bg-secondary mb-6">
              <Link href={`/product/${product.id}`}>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
              >
                <Heart size={18} className={isInWishlist(product.id) ? "fill-red-500 text-red-500" : "text-gray-400"} />
              </button>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">{product.category}</p>
              <Link href={`/product/${product.id}`}>
                <h3 className="text-md font-serif group-hover:text-accent transition-colors">{product.name}</h3>
              </Link>
              <p className="text-sm text-gray-600">{formatPrice(product.price)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
