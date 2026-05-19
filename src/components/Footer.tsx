import { Link } from 'react-router-dom';
import { Mail, Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-black text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="flex flex-col space-y-6">
            <h3 className="font-display text-2xl font-bold tracking-widest">AETHER</h3>
            <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
              Redefining the modern silhouette with uncompromising quality and minimalist cinematic aesthetics.
            </p>
            <div className="flex space-x-4">
              <Instagram size={18} className="cursor-pointer hover:text-zinc-400 transition-colors" />
              <Twitter size={18} className="cursor-pointer hover:text-zinc-400 transition-colors" />
              <Facebook size={18} className="cursor-pointer hover:text-zinc-400 transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-zinc-500">Shop</h4>
            <ul className="space-y-4 text-xs font-medium tracking-wider">
              <li><Link to="/shop" className="hover:text-zinc-400 transition-colors">All Products</Link></li>
              <li><Link to="/shop?category=Hoodies" className="hover:text-zinc-400 transition-colors">Hoodies</Link></li>
              <li><Link to="/shop?category=Sneakers" className="hover:text-zinc-400 transition-colors">Footwear</Link></li>
              <li><Link to="/shop?category=Accessories" className="hover:text-zinc-400 transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-zinc-500">Support</h4>
            <ul className="space-y-4 text-xs font-medium tracking-wider">
              <li><Link to="/contact" className="hover:text-zinc-400 transition-colors">Contact</Link></li>
              <li><Link to="/shipping" className="hover:text-zinc-400 transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/faq" className="hover:text-zinc-400 transition-colors">FAQs</Link></li>
              <li><Link to="/size-guide" className="hover:text-zinc-400 transition-colors">Size Guide</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-zinc-500">Newsletter</h4>
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent border-b border-zinc-700 py-3 text-sm focus:outline-none focus:border-white transition-colors"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 hover:text-zinc-400 transition-colors">
                <Mail size={18} />
              </button>
            </div>
            <p className="text-[10px] text-zinc-500 mt-4 leading-relaxed">
              Join the AETHER archive for exclusive drops and cinematic updates.
            </p>
          </div>
        </div>

        <div className="border-top border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-zinc-500 space-y-4 md:space-y-0">
          <span>&copy; 2026 AETHER Archive. All rights reserved.</span>
          <div className="flex space-x-8">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
