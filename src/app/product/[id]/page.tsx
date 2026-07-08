'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { Heart, Minus, Plus, ShoppingBag } from 'lucide-react';

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;
  const product = products.find((p) => p.id === id);

  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);

  if (!product) return <div className="py-20 text-center">Product not found.</div>;

  const handleAddToCart = () => {
    if (product.variants.length > Object.keys(selectedVariants).length) {
      alert('Please select all options');
      return;
    }
    addToCart(product, selectedVariants, quantity);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[4/5] bg-secondary overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <div key={idx} className="aspect-square bg-secondary overflow-hidden cursor-pointer">
                  <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold">{product.category}</p>
            <h1 className="text-4xl md:text-5xl font-serif">{product.name}</h1>
            <p className="text-2xl font-light">{formatPrice(product.price)}</p>
          </div>

          <div className="border-t border-b border-secondary py-8">
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Variants */}
          {product.variants.map((variant) => (
            <div key={variant.id} className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest font-bold">{variant.name}</h4>
              <div className="flex flex-wrap gap-3">
                {variant.options.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedVariants({ ...selectedVariants, [variant.name]: option })}
                    className={`px-4 py-2 text-sm border transition-all ${
                      selectedVariants[variant.name] === option
                        ? 'border-accent bg-accent text-white'
                        : 'border-gray-200 hover:border-accent'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity and Actions */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-8">
              <div className="flex items-center border border-gray-200">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:text-accent transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:text-accent transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="btn btn-primary flex-grow flex items-center justify-center gap-2 py-4"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </button>
            </div>

            <button
              onClick={() => toggleWishlist(product)}
              className="flex items-center gap-2 text-sm uppercase tracking-widest hover:text-accent transition-colors"
            >
              <Heart size={18} className={isInWishlist(product.id) ? "fill-red-500 text-red-500" : ""} />
              {isInWishlist(product.id) ? 'Saved to Wishlist' : 'Add to Wishlist'}
            </button>
          </div>

          <div className="pt-8 text-xs text-gray-500 space-y-2">
            <p>Free shipping on orders over $100.</p>
            <p>Ships within 2-3 business days.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
