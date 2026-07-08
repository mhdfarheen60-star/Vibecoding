'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { categories } from '../data/products';
import { cn } from '../lib/utils';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full bg-primary/80 backdrop-blur-md border-b border-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link href="/" className="text-2xl font-serif tracking-widest text-accent font-semibold">
            ESSENCE
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm uppercase tracking-widest hover:text-accent transition-colors">Home</Link>
            <div className="relative group">
              <Link href="/shop" className="text-sm uppercase tracking-widest hover:text-accent transition-colors">Shop</Link>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg border border-secondary opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/shop/${cat.slug}`}
                    className="block px-4 py-2 text-sm hover:bg-secondary transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/about" className="text-sm uppercase tracking-widest hover:text-accent transition-colors">About</Link>
            <Link href="/faq" className="text-sm uppercase tracking-widest hover:text-accent transition-colors">FAQ</Link>
            <Link href="/contact" className="text-sm uppercase tracking-widest hover:text-accent transition-colors">Contact</Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="hover:text-accent transition-colors">
              <Search size={20} />
            </button>
            <Link href="/cart" className="relative hover:text-accent transition-colors">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-secondary space-y-4">
            <Link href="/" className="block text-sm uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link href="/shop" className="block text-sm uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Shop</Link>
            <Link href="/about" className="block text-sm uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>About</Link>
            <Link href="/faq" className="block text-sm uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>FAQ</Link>
            <Link href="/contact" className="block text-sm uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          </div>
        )}

        {/* Search Overlay (Simulated) */}
        {isSearchOpen && (
          <div className="py-4 border-t border-secondary">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-transparent border-b border-accent py-2 outline-none"
              autoFocus
            />
          </div>
        )}
      </div>
    </header>
  );
}
