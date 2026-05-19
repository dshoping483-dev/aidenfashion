import { Hero } from '../components/home/Hero';
import { NewArrivals } from '../components/home/NewArrivals';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function Home() {
  return (
    <div>
      <Hero />
      
      {/* Editorial Section */}
      <section className="py-40 bg-zinc-50 overflow-hidden border-b border-black/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2 }}
              viewport={{ once: true }}
              className="lg:col-span-7 relative aspect-[16/10] bg-zinc-200 overflow-hidden border border-black/5"
            >
              <img 
                src="/src/assets/images/lifestyle_streetwear_premium_1779208435134.png" 
                alt="Lifestyle" 
                className="w-full h-full object-cover grayscale-[30%]"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:col-span-5 max-w-md"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-black/40 mb-8 block">Our Ethos / Architecture</span>
              <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight mb-8 leading-[0.9] uppercase">
                CRAFTED FOR THE <span className="italic font-light lowercase font-serif italic text-zinc-400">obsessed</span>
              </h2>
              <p className="text-zinc-600 leading-relaxed mb-12 text-sm tracking-tight font-medium">
                AETHER was born out of a rebellion against fast fashion. Every piece in our collection is meticulously engineered in our Porto studio, combining architectural silhouettes with premium heavy-weight materials.
              </p>
              <Link to="/about" className="inline-flex items-center space-x-8 group">
                <span className="text-[11px] uppercase font-black tracking-[0.2em] border-b-2 border-brand-black pb-2">Investigate Archive</span>
                <ArrowRight size={18} className="group-hover:translate-x-4 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <NewArrivals />

      {/* Featured Collection Banner */}
      <section className="relative h-[90vh] overflow-hidden group border-y border-black/5">
        <img 
          src="/src/assets/images/collection_sneakers_luxury_1779208418187.png" 
          alt="Footwear" 
          className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110 grayscale-[10%]"
        />
        <div className="absolute inset-0 bg-brand-gray/20 group-hover:bg-brand-gray/40 transition-colors duration-1000" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-brand-black text-center p-6 bg-white/60 backdrop-blur-sm mx-auto my-auto h-fit w-fit lg:p-32 border border-black/5">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
             <span className="text-[10px] uppercase tracking-[0.4em] mb-6 block font-black opacity-40 leading-none">Limited Drop 002</span>
             <h2 className="text-4xl md:text-8xl font-display font-black tracking-tighter mb-12 leading-none uppercase">THE RUNNER<br/>V1 EXCLUSIVE</h2>
             <Link to="/shop?category=Sneakers">
               <Button variant="primary" size="lg">Secure Pair</Button>
             </Link>
          </motion.div>
        </div>
      </section>

      {/* Trust Markers / Marquee */}
      <section className="py-20 bg-brand-black text-white overflow-hidden border-y border-zinc-800">
        <div className="flex space-x-20 whitespace-nowrap animate-marquee">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center space-x-12">
               <span className="text-[10px] uppercase tracking-[0.4em] font-medium opacity-50">Global Shipping</span>
               <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
               <span className="text-[10px] uppercase tracking-[0.4em] font-medium opacity-50">Premium Heavy Cotton</span>
               <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
               <span className="text-[10px] uppercase tracking-[0.4em] font-medium opacity-50">Limited Edition Drops</span>
               <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
