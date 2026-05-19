import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/utils';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'motion/react';

export default function Cart() {
  const { cart, removeFromCart, totalItems } = useCart();
  
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="bg-white min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-zinc-50 rounded-full flex items-center justify-center mb-8">
          <ShoppingBag size={40} strokeWidth={1} className="text-zinc-300" />
        </div>
        <h1 className="text-3xl font-display font-medium uppercase tracking-tight mb-4">Your Archive is Empty</h1>
        <p className="text-zinc-500 text-sm max-w-xs leading-relaxed mb-10 font-light">
          You haven't added any pieces to your archive yet. Explore the latest drops.
        </p>
        <Link to="/shop">
          <Button size="lg">Explore Collection</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-12 pb-32">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-display font-medium uppercase tracking-tight mb-20 px-6">My Archive</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-12">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col sm:flex-row gap-8 pb-12 border-b border-zinc-100"
                >
                  <Link to={`/product/${item.id}`} className="w-full sm:w-48 aspect-[3/4] bg-brand-gray overflow-hidden">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                  </Link>
                  
                  <div className="flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-medium tracking-tight uppercase">{item.name}</h3>
                        <p className="text-[10px] text-zinc-400 mt-2 uppercase tracking-widest">
                          {item.selectedColor} &mdash; {item.selectedSize}
                        </p>
                      </div>
                      <span className="text-lg font-display font-medium">{formatPrice(item.price)}</span>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center space-x-6 border border-zinc-100 px-4 py-2">
                        <button className="hover:text-zinc-400"><Minus size={14} /></button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button className="hover:text-zinc-400"><Plus size={14} /></button>
                      </div>
                      
                      <button 
                        onClick={() => removeFromCart(item.id, item.selectedColor, item.selectedSize)}
                        className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 hover:text-red-500 transition-colors flex items-center space-x-2"
                      >
                        <Trash2 size={14} />
                        <span>Remove Item</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* Upsell Placeholder */}
            <div className="bg-brand-gray p-10 flex flex-col md:flex-row items-center justify-between gap-10">
               <div>
                 <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Free Global Shipping Over $500</h4>
                 <p className="text-xs text-zinc-500 font-light">Add one more piece to secure complimentary priority transit.</p>
               </div>
               <Link to="/shop">
                 <Button variant="ghost" className="border-b border-brand-black pb-1 leading-none rounded-none px-0">Continue Shopping</Button>
               </Link>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-12">
              <div className="bg-zinc-50 p-10 space-y-8">
                <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400 mb-4 block">Order Summary</h4>
                
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500 font-light">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500 font-light">Shipping</span>
                    <span className="font-medium">{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500 font-light">Tax Estimate</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                </div>

                <div className="pt-8 border-t border-zinc-200 flex justify-between items-end">
                  <span className="text-[10px] uppercase tracking-widest font-bold">Total Charge</span>
                  <span className="text-3xl font-display font-medium tracking-tight">{formatPrice(total)}</span>
                </div>

                <Link to="/checkout" className="block">
                  <Button size="full" className="flex items-center justify-center space-x-4 h-16">
                    <span>Secure Checkout</span>
                    <ArrowRight size={18} />
                  </Button>
                </Link>

                {/* Trust Badges */}
                <div className="flex flex-col space-y-4 pt-4 border-t border-zinc-200">
                  <div className="flex items-center space-x-3 text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                    <ShieldCheck size={16} />
                    <span>SSL Secured Payment</span>
                  </div>
                  <div className="flex items-center space-x-3 text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                    <Truck size={16} />
                    <span>Insured Priority Shipping</span>
                  </div>
                </div>
              </div>

              {/* Coupon / Promo */}
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">Promotional Code</h4>
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    placeholder="ENTER CODE" 
                    className="flex-grow bg-transparent border border-zinc-200 px-6 py-4 text-[10px] focus:outline-none focus:border-brand-black transition-colors"
                  />
                  <Button variant="outline" className="px-8 bg-white border-zinc-200">Apply</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
