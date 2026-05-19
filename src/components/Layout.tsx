import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { motion } from 'motion/react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col pt-24">
      <Navbar />
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex-grow"
      >
        {children}
      </motion.main>
      
      {/* Bottom Rail Footer (Desktop Only) */}
      <footer className="hidden lg:flex h-20 bg-white border-t border-black/10 items-center justify-between px-12 fixed bottom-0 left-0 w-full z-40">
        <div className="flex items-center gap-12">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-bold text-gray-400 tracking-widest mb-1 leading-none">Stock Status</span>
            <span className="text-[11px] font-bold leading-none tracking-tight">82% Of Inventory Allocated</span>
          </div>
          <div className="h-8 w-[1px] bg-black/10"></div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-bold text-gray-400 tracking-widest mb-1 leading-none">Client Support</span>
            <span className="text-[11px] font-bold underline cursor-pointer leading-none tracking-tight">Contact Concierge</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-zinc-200 border-2 border-white shadow-sm"></div>
            <div className="w-8 h-8 rounded-full bg-zinc-300 border-2 border-white shadow-sm"></div>
            <div className="w-8 h-8 rounded-full bg-zinc-400 border-2 border-white shadow-sm"></div>
          </div>
          <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter self-center">+412 Online now</span>
        </div>

        <div className="flex gap-8 items-center">
           <span className="text-[11px] font-bold uppercase tracking-widest">Instagram</span>
           <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">TikTok</span>
           <div className="px-5 py-2.5 bg-black text-white text-[10px] font-bold rounded-full cursor-pointer hover:scale-105 transition-transform tracking-tight">
             Limited Drop Countdown: 04:22:18
           </div>
        </div>
      </footer>

      {/* Standard Footer */}
      <Footer />
    </div>
  );
};
