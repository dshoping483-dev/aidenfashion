import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'Collections', path: '/collections' },
    { name: 'Editorial', path: '/about' },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="fixed top-0 left-0 w-full h-8 bg-black text-white text-[10px] uppercase tracking-[0.2em] flex items-center justify-center font-medium z-[60]">
        Complimentary Express Shipping on Orders Over $250.00 — Shop Winter Drop 01
      </div>

      <header
        className={cn(
          'fixed top-8 left-0 w-full h-16 z-50 transition-all duration-500',
          isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-black/5 shadow-sm' : 'bg-transparent'
        )}
      >
        <div className="h-full px-10 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden text-brand-black"
          >
            <Menu size={20} />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex flex-1 items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-[11px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <div className="flex-1 text-center">
            <Link 
              to="/" 
              className="text-2xl font-black tracking-[-0.05em] uppercase inline-block"
            >
              AETHER
            </Link>
          </div>

          {/* Actions */}
          <div className="flex-1 flex justify-end items-center gap-6 text-[11px] font-bold uppercase tracking-widest">
            <button className="hover:opacity-50 transition-opacity flex items-center gap-2">
              <Search size={16} strokeWidth={2} />
              <span className="hidden sm:inline">Search</span>
            </button>
            <Link to="/account" className="hover:opacity-50 transition-opacity flex items-center gap-2">
              <User size={16} strokeWidth={2} />
              <span className="hidden sm:inline">Account</span>
            </Link>
            <Link to="/cart" className="relative hover:opacity-50 transition-opacity flex items-center gap-2">
              <span>Bag</span>
              <span className="bg-black text-white px-1.5 py-0.5 rounded-full text-[8px] font-bold min-w-[1.2rem] h-[1.2rem] flex items-center justify-center">
                {totalItems}
              </span>
            </Link>
          </div>
        </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] bg-white z-[70] p-10 flex flex-col"
            >
              <div className="flex justify-between items-center mb-20">
                <span className="font-display font-bold tracking-[0.2em]">AETHER</span>
                <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
              </div>
              <nav className="flex flex-col space-y-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-light uppercase tracking-widest"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
    </>
  );
};
