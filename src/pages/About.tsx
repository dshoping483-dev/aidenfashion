import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-brand-black">
        <motion.div 
           initial={{ opacity: 0, scale: 1.1 }}
           animate={{ opacity: 0.6, scale: 1 }}
           transition={{ duration: 1.5 }}
           className="absolute inset-0"
        >
          <img src="/src/assets/images/lifestyle_streetwear_premium_1779208435134.png" className="w-full h-full object-cover" alt="About Hero" />
        </motion.div>
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-8xl font-display font-medium tracking-tight uppercase"
          >
            Our Archive
          </motion.h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-32">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="space-y-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-zinc-400">Since 2024</span>
              <h2 className="text-4xl md:text-6xl font-display font-medium leading-tight">THE FABRICATION OF <span className="italic font-light">SILENCE</span></h2>
              <p className="text-lg text-zinc-600 font-light leading-relaxed">
                AETHER was founded in a small studio in Porto with a singular vision: to create a wardrobe that speaks through silhouette rather than logos. We believe luxury is found in the weight of the fabric, the precision of the stitch, and the timelessness of the form.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
               <motion.div
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 className="aspect-[3/4] bg-brand-gray overflow-hidden"
               >
                 <img src="/src/assets/images/collection_sneakers_luxury_1779208418187.png" className="w-full h-full object-cover" alt="Detail" />
               </motion.div>
               <div className="flex flex-col justify-center space-y-8">
                  <h3 className="text-2xl font-display font-bold uppercase tracking-widest">Architectural Engineering</h3>
                  <p className="text-zinc-500 font-light leading-relaxed">
                    Every piece is engineered using custom-developed fabrics. Our heavyweight jersey is knitted specifically for us, ensuring a structure that holds its shape wash after wash. We don't just design clothes; we build them.
                  </p>
                  <ul className="space-y-4 text-xs uppercase tracking-widest font-bold">
                    <li className="flex items-center space-x-4">
                      <div className="w-4 h-[1px] bg-brand-black" />
                      <span>Sustainably Sourced Materials</span>
                    </li>
                    <li className="flex items-center space-x-4">
                      <div className="w-4 h-[1px] bg-brand-black" />
                      <span>Ethically Produced in Portugal</span>
                    </li>
                    <li className="flex items-center space-x-4">
                      <div className="w-4 h-[1px] bg-brand-black" />
                      <span>Limited Edition Drops Only</span>
                    </li>
                  </ul>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Banner */}
      <section className="py-40 bg-zinc-50 text-center">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-2xl md:text-4xl font-display font-light text-zinc-400 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            "WE ARE NOT IN THE BUSINESS OF CLOTHING. WE ARE IN THE BUSINESS OF <span className="text-brand-black font-medium">DEFINING PERCEPTION.</span>"
          </motion.h2>
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold">&mdash; AETHER ARCHIVE FOUNDER</span>
        </div>
      </section>
    </div>
  );
}
