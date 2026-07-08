'use client';

import React from 'react';
import Link from 'next/link';
import { products, categories } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useParams } from 'next/navigation';

export default function CategoryPage() {
  const params = useParams();
  const categorySlug = params.category as string;
  const category = categories.find(c => c.slug === categorySlug);
  const { toggleWishlist, isInWishlist } = useCart();

  if (!category) return <div className="py-20 text-center">Category not found.</div>;

  const filteredProducts = products.filter(p => p.category === categorySlug);

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="mb-12 border-b border-secondary pb-8">
        <h1 className="text-4xl font-serif">{category.name}</h1>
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
