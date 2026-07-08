'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { Trash2, Minus, Plus, ArrowRight, Heart } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, wishlist, toggleWishlist, isInWishlist } = useCart();

  if (cart.length === 0 && wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center space-y-6">
        <h1 className="text-4xl font-serif">Your cart is empty</h1>
        <p className="text-gray-600">Discover our curated collection and find something you love.</p>
        <Link href="/shop" className="btn btn-primary inline-block">
          Explore Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-20">
      <h1 className="text-4xl font-serif mb-12">Shopping Bag</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.length > 0 ? (
            cart.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="flex gap-6 border-b border-secondary pb-8">
                <div className="w-24 h-32 bg-secondary flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-serif text-lg">{item.name}</h3>
                      <div className="text-xs text-gray-500 mt-1">
                        {Object.entries(item.selectedVariants).map(([k, v]) => (
                          <span key={k} className="mr-4 uppercase tracking-tighter">{k}: {v}</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm font-medium">{formatPrice(item.price)}</p>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border border-gray-200">
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedVariants, item.quantity - 1)}
                        className="p-2 hover:text-accent"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-xs">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedVariants, item.quantity + 1)}
                        className="p-2 hover:text-accent"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id, item.selectedVariants)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 italic">No items in your bag yet.</p>
          )}

          {/* Wishlist Section */}
          {wishlist.length > 0 && (
            <div className="mt-20">
              <h2 className="text-2xl font-serif mb-8 border-b border-secondary pb-4">Saved for Later</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {wishlist.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-secondary/30">
                    <div className="w-16 h-20 bg-secondary flex-shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-sm font-serif">{item.name}</h4>
                      <p className="text-xs text-gray-600 mb-2">{formatPrice(item.price)}</p>
                      <div className="flex gap-4">
                        <Link href={`/product/${item.id}`} className="text-[10px] uppercase tracking-widest border-b border-accent">View</Link>
                        <button
                          onClick={() => toggleWishlist(item)}
                          className="text-[10px] uppercase tracking-widest text-red-500"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        {cart.length > 0 && (
          <div className="bg-secondary p-8 space-y-6 h-fit">
            <h2 className="text-xl font-serif">Order Summary</h2>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="italic">Calculated at checkout</span>
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
            </div>
            <Link href="/checkout" className="btn btn-primary w-full flex items-center justify-center gap-2 py-4">
              Proceed to Checkout
              <ArrowRight size={18} />
            </Link>
            <p className="text-[10px] text-center text-gray-500 uppercase tracking-widest">
              Secure Checkout Powered by Stripe
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
