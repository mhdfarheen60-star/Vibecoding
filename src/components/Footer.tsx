import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-secondary mt-20 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-semibold tracking-widest">ESSENCE</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Curating beauty for your everyday life. We believe in slow living and intentional design.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop" className="hover:text-accent transition-colors">Shop All</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">Our Story</Link></li>
              <li><Link href="/faq" className="hover:text-accent transition-colors">Shipping & Returns</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Customer Care</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/faq" className="hover:text-accent transition-colors">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Newsletter</h4>
            <p className="text-sm text-gray-600 mb-4">Join our community for updates and inspiration.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-primary border border-gray-200 px-3 py-2 text-sm w-full focus:outline-none focus:border-accent"
              />
              <button className="bg-accent text-white px-4 py-2 text-sm hover:bg-opacity-90 transition-all">Join</button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-12 pt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} ESSENCE Boutique. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
