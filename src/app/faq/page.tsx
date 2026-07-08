import React from 'react';

const faqs = [
  {
    q: "How long will it take to receive my order?",
    a: "Orders are typically processed within 2-3 business days. Shipping times vary by location but usually take 5-7 business days within the continental US."
  },
  {
    q: "Do you ship internationally?",
    a: "Currently, we only ship within North America. We are working on expanding our delivery options to reach our international community soon."
  },
  {
    q: "What is your return policy?",
    a: "We accept returns of unused and unopened items within 30 days of delivery. Please note that candles that have been lit cannot be returned."
  },
  {
    q: "Are your candles eco-friendly?",
    a: "Yes! Our candles are made from 100% natural soy wax, lead-free cotton wicks, and phthalate-free fragrance oils."
  }
];

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-serif mb-16 text-center">Frequently Asked Questions</h1>

        <div className="space-y-12">
          {faqs.map((faq, idx) => (
            <div key={idx} className="space-y-4">
              <h3 className="text-xl font-serif">{faq.q}</h3>
              <p className="text-gray-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-secondary/50 text-center space-y-6">
          <h2 className="text-2xl font-serif">Shipping Rates</h2>
          <div className="space-y-2 text-sm text-gray-600">
            <p>Standard Shipping (5-7 days): $8.00</p>
            <p>Express Shipping (2-3 days): $15.00</p>
            <p>Orders over $100: FREE</p>
          </div>
        </div>
      </div>
    </div>
  );
}
