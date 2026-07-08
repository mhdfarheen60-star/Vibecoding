'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
      clearCart();
    }, 2000);
  };

  if (isComplete) {
    return (
      <div className="container mx-auto px-4 py-32 text-center space-y-6">
        <CheckCircle2 size={64} className="mx-auto text-accent" />
        <h1 className="text-4xl font-serif">Thank you for your order!</h1>
        <p className="text-gray-600 max-w-md mx-auto">
          Your order has been placed successfully. We'll send you a confirmation email with your tracking details shortly.
        </p>
        <Link href="/shop" className="btn btn-primary inline-block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <p>No items in your cart to checkout.</p>
        <Link href="/shop" className="text-accent underline mt-4 block">Return to Shop</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-20">
      <Link href="/cart" className="flex items-center gap-2 text-xs uppercase tracking-widest mb-12 hover:text-accent transition-colors">
        <ArrowLeft size={14} />
        Back to Bag
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Checkout Form */}
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-serif mb-6">Contact Information</h2>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-accent outline-none transition-colors"
              required
            />
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-6">Shipping Address</h2>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="bg-transparent border-b border-gray-300 py-3 focus:border-accent outline-none" required />
              <input type="text" placeholder="Last Name" className="bg-transparent border-b border-gray-300 py-3 focus:border-accent outline-none" required />
              <input type="text" placeholder="Address" className="col-span-2 bg-transparent border-b border-gray-300 py-3 focus:border-accent outline-none" required />
              <input type="text" placeholder="City" className="bg-transparent border-b border-gray-300 py-3 focus:border-accent outline-none" required />
              <input type="text" placeholder="ZIP / Postal Code" className="bg-transparent border-b border-gray-300 py-3 focus:border-accent outline-none" required />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-6">Payment Details</h2>
            <div className="bg-secondary p-6 space-y-4">
              <input type="text" placeholder="Card Number" className="w-full bg-white border border-gray-200 px-4 py-3 focus:border-accent outline-none" required />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="MM/YY" className="bg-white border border-gray-200 px-4 py-3 focus:border-accent outline-none" required />
                <input type="text" placeholder="CVC" className="bg-white border border-gray-200 px-4 py-3 focus:border-accent outline-none" required />
              </div>
            </div>
          </section>

          <button
            onClick={handleSubmit}
            disabled={isProcessing}
            className="btn btn-primary w-full py-5 text-lg"
          >
            {isProcessing ? 'Processing...' : `Pay ${formatPrice(cartTotal)}`}
          </button>
        </div>

        {/* Order Summary */}
        <div className="space-y-8">
          <h2 className="text-2xl font-serif">In Your Bag</h2>
          <div className="space-y-6">
            {cart.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="w-16 h-20 bg-secondary flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <h4 className="text-sm font-serif">{item.name}</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm">{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-8 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className="text-accent font-bold uppercase tracking-tighter">Free</span>
            </div>
            <div className="flex justify-between font-bold text-xl pt-4">
              <span>Total</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
