import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Heart, Share2, Ruler, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { formatPrice } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    if (product) {
       setSelectedColor(product.colors[0]);
    }
  }, [product]);

  if (!product) return <div>Product Not Found</div>;

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addToCart(product, selectedColor, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-4 mb-12 text-[10px] uppercase tracking-[0.2em] font-medium text-zinc-400">
          <Link to="/" className="hover:text-brand-black">Home</Link>
          <ChevronRight size={12} strokeWidth={1.5} />
          <Link to="/shop" className="hover:text-brand-black">Archive</Link>
          <ChevronRight size={12} strokeWidth={1.5} />
          <span className="text-brand-black">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            <div className="bg-brand-gray aspect-[3/4] overflow-hidden group relative">
              <motion.img 
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <button className="absolute top-8 right-8 p-3 rounded-full bg-white/80 backdrop-blur-md hover:bg-white transition-colors">
                <Heart size={20} strokeWidth={1.5} />
              </button>
            </div>
            
            {/* Additional Images (Placeholders) */}
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-brand-gray aspect-[3/4] overflow-hidden">
                <img src={product.images[0]} alt="View 2" className="w-full h-full object-cover grayscale" />
              </div>
               <div className="bg-brand-gray aspect-[3/4] overflow-hidden">
                <img src={product.images[0]} alt="View 3" className="w-full h-full object-cover brightness-50" />
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="sticky top-32">
              <div className="flex flex-col mb-10">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-zinc-400 mb-4 block">{product.category}</span>
                <h1 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-4">{product.name}</h1>
                <p className="text-2xl font-display">{formatPrice(product.price)}</p>
              </div>

              <p className="text-zinc-600 text-sm leading-relaxed mb-12 font-light">
                {product.description}
              </p>

              {/* Color Selector */}
              <div className="mb-10">
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 flex items-center justify-between">
                  <span>Color: <span className="text-zinc-400 ml-2 font-normal">{selectedColor}</span></span>
                </h4>
                <div className="flex space-x-4">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border p-1 transition-all ${
                        selectedColor === color ? 'border-brand-black' : 'border-transparent'
                      }`}
                    >
                      <div className="w-full h-full rounded-full bg-zinc-200" title={color} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold">Select Size</h4>
                  <button className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-medium opacity-50 hover:opacity-100 transition-opacity">
                    <Ruler size={14} />
                    <span>Size Guide</span>
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-4 text-[10px] uppercase tracking-widest font-bold border transition-all ${
                        selectedSize === size 
                          ? 'border-brand-black bg-brand-black text-white' 
                          : 'border-zinc-100 text-zinc-500 hover:border-zinc-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col space-y-4 mb-12">
                <Button 
                  onClick={handleAddToCart}
                  size="full"
                  className="relative overflow-hidden"
                >
                  <AnimatePresence mode="wait">
                    {isAdded ? (
                      <motion.span
                        key="added"
                        initial={{ y: 20 }}
                        animate={{ y: 0 }}
                        exit={{ y: -20 }}
                      >
                        Added to Archive
                      </motion.span>
                    ) : (
                      <motion.span
                        key="add"
                        initial={{ y: 20 }}
                        animate={{ y: 0 }}
                        exit={{ y: -20 }}
                      >
                        Add to Archive
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>
                <div className="flex space-x-4">
                  <Button variant="outline" size="full" className="flex items-center justify-center space-x-3">
                    <Heart size={18} />
                    <span>Wishlist</span>
                  </Button>
                   <Button variant="outline" className="px-6">
                    <Share2 size={18} />
                  </Button>
                </div>
              </div>

              {/* Accents/Features */}
              <div className="border-t border-zinc-100 pt-10 space-y-8">
                <div className="flex items-start space-x-6">
                  <Truck size={20} strokeWidth={1} className="mt-1" />
                  <div>
                    <h5 className="text-[10px] uppercase tracking-widest font-bold mb-1">Global Shipping</h5>
                    <p className="text-xs text-zinc-400">Complimentary priority shipping on all archive orders.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <RotateCcw size={20} strokeWidth={1} className="mt-1" />
                  <div>
                    <h5 className="text-[10px] uppercase tracking-widest font-bold mb-1">Lifetime Guarantee</h5>
                    <p className="text-xs text-zinc-400">Engineered for durability. 30-day effortless returns.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Recommended Section */}
        <section className="mt-40">
           <div className="flex items-end justify-between mb-16 px-6">
              <h2 className="text-4xl font-display font-medium tracking-tight uppercase">Recommended Pieces</h2>
              <Link to="/shop" className="text-xs font-bold uppercase tracking-widest border-b border-brand-black pb-1 hover:opacity-50 transition-opacity">View All</Link>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
           </div>
        </section>
      </div>
    </div>
  );
}
