import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const setCategory = (cat: string) => {
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <section className="bg-white min-h-screen pt-12 pb-32">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col space-y-6 mb-16 underline-offset-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
             <div>
               <h1 className="text-5xl font-display font-medium uppercase tracking-tight">The Archive</h1>
               <p className="text-zinc-400 text-xs uppercase tracking-widest mt-4">Showing {filteredProducts.length} results</p>
             </div>
             
             {/* Desktop Filters */}
             <div className="hidden lg:flex items-center space-x-12">
               {CATEGORIES.map((cat) => (
                 <button
                   key={cat}
                   onClick={() => setCategory(cat)}
                   className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-all ${
                     activeCategory === cat ? 'text-brand-black border-b border-brand-black pb-1' : 'text-zinc-400 hover:text-brand-black'
                   }`}
                 >
                   {cat}
                 </button>
               ))}
             </div>

             <button 
               onClick={() => setIsFilterOpen(!isFilterOpen)}
               className="lg:hidden flex items-center space-x-2 text-xs font-bold uppercase tracking-widest"
             >
               <SlidersHorizontal size={16} />
               <span>Filters</span>
             </button>
          </div>
        </div>

        {/* Mobile Filter Drawer Placeholder (Expandable) */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden mb-12 border-b border-zinc-100"
            >
              <div className="flex flex-wrap gap-4 pb-8">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setCategory(cat);
                      setIsFilterOpen(false);
                    }}
                    className={`px-6 py-2 text-[10px] uppercase tracking-widest border transition-colors ${
                      activeCategory === cat ? 'bg-brand-black text-white' : 'border-zinc-200 text-zinc-500'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-20">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-zinc-400 uppercase tracking-widest text-xs">No pieces found in this category.</p>
            <button 
              onClick={() => setCategory('All')}
              className="mt-6 text-brand-black font-bold uppercase tracking-widest text-xs border-b border-brand-black pb-1"
            >
              Back to All Archive
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
