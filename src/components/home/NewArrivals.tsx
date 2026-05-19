import { motion } from 'motion/react';
import { ProductCard } from '../ProductCard';
import { PRODUCTS } from '../../constants';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const NewArrivals = () => {
  const newProducts = PRODUCTS.filter(p => p.isNew).slice(0, 4);

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-black/40 mb-6 block">Series 01 / Selected Extracts</span>
            <h2 className="text-4xl md:text-6xl font-black font-display tracking-tight uppercase leading-none">New Movements</h2>
          </div>
          <Link 
            to="/shop" 
            className="group flex items-center space-x-6 text-[11px] font-black uppercase tracking-[0.2em] transition-opacity hover:opacity-50"
          >
            <span>View All Narrative</span>
            <div className="w-12 h-0.5 bg-brand-black group-hover:w-16 transition-all duration-300" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
