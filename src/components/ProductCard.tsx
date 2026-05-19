import React from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { formatPrice } from '../lib/utils';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer"
    >
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden bg-brand-gray aspect-[3/4] border border-black/5">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Quick View Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 linear">
          <div className="bg-white text-brand-black text-[10px] uppercase font-black text-center py-4 tracking-[0.2em] shadow-xl border border-black/5">
            Quick Add
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-6 left-6 flex flex-col space-y-2">
          {product.isNew && (
            <span className="bg-brand-black text-white px-3 py-1.5 text-[8px] uppercase tracking-[0.3em] font-black">New Entry</span>
          )}
          {product.isBestSeller && (
            <span className="bg-white text-brand-black border border-black/10 px-3 py-1.5 text-[8px] uppercase tracking-[0.3em] font-black">Core Drop</span>
          )}
        </div>

        <button className="absolute top-6 right-6 p-2 rounded-full hover:bg-white transition-colors group/heart">
          <Heart size={16} strokeWidth={1.5} className="group-hover/heart:fill-black transition-colors" />
        </button>
      </Link>

      <div className="mt-8 flex flex-col items-start gap-4">
        <div className="w-full flex justify-between items-end">
          <div className="flex flex-col gap-1">
            <h3 className="text-[12px] font-black tracking-widest uppercase text-brand-black leading-none">{product.name}</h3>
            <p className="text-[9px] text-zinc-400 uppercase font-black tracking-[0.2em] leading-none">{product.category} / Limited</p>
          </div>
          <span className="text-[12px] font-display font-medium tracking-tighter">{formatPrice(product.price)}</span>
        </div>
        <button className="text-[10px] uppercase font-black tracking-widest border-b border-brand-black pb-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           Extract Piece
        </button>
      </div>
    </motion.div>
  );
};
