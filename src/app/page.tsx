'use client';

import React from 'react';
import Link from 'next/link';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Home() {
  const featuredProducts = products.filter(p => p.featured);
  const { toggleWishlist, isInWishlist } = useCart();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="relative z-10 text-center px-4 space-y-6">
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight">Elegance in Every Detail</h1>
          <p className="text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto">
            A curated collection of lifestyle essentials designed to elevate your home and spirit.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/shop" className="btn btn-primary">
              Shop the Collection
            </Link>
            <Link href="/about" className="btn btn-outline">
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="container mx-auto px-4 py-24">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif">The Curated Edit</h2>
          <div className="w-12 h-[1px] bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden aspect-[4/5] bg-secondary mb-6">
                <Link href={`/product/${product.id}`}>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </Link>
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                >
                  <Heart size={18} className={isInWishlist(product.id) ? "fill-red-500 text-red-500" : "text-gray-400"} />
                </button>
              </div>
              <div className="space-y-1 text-center">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">{product.category}</p>
                <Link href={`/product/${product.id}`}>
                  <h3 className="text-lg font-serif group-hover:text-accent transition-colors">{product.name}</h3>
                </Link>
                <p className="text-sm text-gray-600">{formatPrice(product.price)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/shop" className="text-sm uppercase tracking-widest border-b border-accent pb-1 hover:text-accent transition-colors">
            View All Products
          </Link>
        </div>
      </section>

      {/* Brand Values */}
      <section className="bg-secondary py-20 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <h4 className="font-serif text-xl italic">Thoughtfully Sourced</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              We partner with artisans who share our commitment to quality and ethical production.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-serif text-xl italic">Timeless Design</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our products are chosen for their enduring aesthetic and functional excellence.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-serif text-xl italic">Sustainable Living</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Small changes lead to a big impact. We prioritize eco-friendly materials and packaging.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
