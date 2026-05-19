import { motion } from 'motion/react';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <section className="h-[calc(100vh-6rem)] grid grid-cols-1 lg:grid-cols-12 bg-white border-b border-black/5 overflow-hidden">
      {/* Editorial Image Section */}
      <div className="lg:col-span-8 relative group border-r border-black/5 overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          src="/src/assets/images/hero_fashion_editorial_1779208401725.png"
          alt="Luxury Fashion Cinematic"
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000"
        />
        {/* Editorial Text Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.4)_0%,_rgba(0,0,0,0.1)_100%)] flex flex-col justify-end p-12 lg:p-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-[10px] uppercase tracking-[0.4em] font-black mb-6 text-brand-black/60"
          >
            Volume 04 / Series 01 &mdash; Archive Extraction
          </motion.p>
          <h1 className="text-[12vw] md:text-[8vw] leading-[0.8] font-black uppercase tracking-tight mb-12">
            Modern<br/>
            <span className="italic font-serif font-light lowercase text-brand-black/40">Antithesis</span>
          </h1>
          <div className="flex flex-wrap gap-6">
            <Link to="/shop">
              <Button variant="primary" size="lg">Shop Narrative</Button>
            </Link>
            <Link to="/about">
              <Button variant="secondary" size="lg" className="border-black">The Lookbook</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Sidebar Featured Section */}
      <div className="hidden lg:flex lg:col-span-4 flex-col bg-brand-gray/30">
        <div className="p-10 border-b border-black/5 flex justify-between items-end">
          <div>
            <h2 className="text-sm uppercase font-black tracking-widest leading-none mb-2">Drop 01: Core</h2>
            <p className="text-[11px] text-zinc-500 italic leading-none tracking-tight">Limited release streetwear essentials</p>
          </div>
          <span className="text-[10px] font-bold tracking-tighter self-end opacity-40">12 / 48</span>
        </div>

        <div className="flex-1 p-10 flex flex-col justify-center space-y-12">
          {/* Featured Product Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="flex gap-6 group cursor-pointer"
          >
            <div className="w-40 h-52 bg-white p-2 relative shadow-sm border border-black/5">
              <img src="/src/assets/images/lifestyle_streetwear_premium_1779208435134.png" className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 px-2 py-1 bg-black text-white text-[8px] uppercase font-bold tracking-widest">New</div>
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-[13px] font-black uppercase tracking-widest leading-none mb-3">HEAVY BOX HOODIE</h3>
              <p className="text-[10px] text-zinc-400 mb-6 uppercase font-bold tracking-tight">Onyx / 480GSM</p>
              <p className="text-sm font-display font-medium tracking-tighter mb-4">$185.00</p>
              <Link to="/product/1">
                <button className="text-[10px] uppercase font-bold tracking-widest border-b-2 border-brand-black pb-0.5 hover:opacity-50 transition-all">Quick View</button>
              </Link>
            </div>
          </motion.div>

          <div className="p-8 bg-white border border-black/5 shadow-sm">
             <div className="flex items-center gap-3 mb-4">
               <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
               <span className="text-[10px] uppercase font-black tracking-widest">Smart Recommendation</span>
             </div>
             <p className="text-[11px] text-zinc-600 leading-relaxed tracking-tight">
               Based on your style profile: The <span className="font-bold underline">AETHER RUNNER V1</span> is trending in your architectural circle.
             </p>
          </div>
        </div>
      </div>
    </section>
  );
};
