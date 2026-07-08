import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-4">
              <h1 className="text-5xl font-serif">Get in Touch</h1>
              <p className="text-gray-600 leading-relaxed">
                Have a question about our products or an order? We'd love to hear from you. Fill out the form or reach out via our contact details.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary flex items-center justify-center rounded-full">
                  <Mail size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email Us</p>
                  <p className="text-sm">hello@essenceboutique.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary flex items-center justify-center rounded-full">
                  <Phone size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Call Us</p>
                  <p className="text-sm">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary flex items-center justify-center rounded-full">
                  <MapPin size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Visit Us</p>
                  <p className="text-sm">123 Artisan Way, Studio 4, Portland, OR</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 shadow-sm border border-secondary">
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold">Your Name</label>
                <input type="text" className="w-full bg-secondary/30 border border-transparent px-4 py-3 focus:bg-white focus:border-accent outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold">Email Address</label>
                <input type="email" className="w-full bg-secondary/30 border border-transparent px-4 py-3 focus:bg-white focus:border-accent outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold">Message</label>
                <textarea rows={5} className="w-full bg-secondary/30 border border-transparent px-4 py-3 focus:bg-white focus:border-accent outline-none transition-all resize-none"></textarea>
              </div>
              <button className="btn btn-primary w-full py-4 uppercase tracking-[0.2em] text-xs font-bold">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
