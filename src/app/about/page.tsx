import React from 'react';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-20">
      <div className="max-w-3xl mx-auto space-y-16">
        <header className="text-center space-y-4">
          <h1 className="text-5xl font-serif">Our Story</h1>
          <p className="text-accent uppercase tracking-[0.4em] text-xs font-bold">The Essence of Living</p>
        </header>

        <section className="aspect-video bg-secondary overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1490131784822-b56a45664a9a?auto=format&fit=crop&q=80&w=2000"
            alt="Artisans at work"
            className="w-full h-full object-cover"
          />
        </section>

        <section className="space-y-8 leading-relaxed text-gray-700">
          <h2 className="text-3xl font-serif text-black">Curating Beauty</h2>
          <p>
            Founded in 2024, ESSENCE began with a simple belief: that the objects we surround ourselves with should bring joy and peace to our daily lives. We started as a small workshop in a quiet corner of the city, focusing on hand-poured candles and locally sourced decor.
          </p>
          <p>
            Today, our boutique has grown into a destination for those seeking curated lifestyle products that blend timeless design with modern functionality. Every item in our collection is handpicked for its quality, craftsmanship, and the story it tells.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-secondary pt-16">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl">Our Philosophy</h3>
            <p className="text-sm text-gray-600">
              We believe in slow living. In a world that's always rushing, we invite you to take a moment for yourself—whether it's lighting a candle at dusk or writing in a linen-bound journal.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-serif text-2xl">Craftsmanship</h3>
            <p className="text-sm text-gray-600">
              We partner with independent artisans and small-scale makers who value heritage techniques. Our commitment to quality ensures that every piece you buy is meant to last.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
