import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Twitter, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function Contact() {
  return (
    <div className="bg-white min-h-screen pt-20">
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          {/* Info */}
          <div className="space-y-20">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-zinc-400 mb-6 block">Support Hub</span>
              <h1 className="text-4xl md:text-7xl font-display font-medium uppercase tracking-tight mb-8">Get In Touch</h1>
              <p className="text-zinc-500 font-light leading-relaxed max-w-md">
                Our concierge team is available Monday through Friday to assist with sizing, order inquiries, and technical support.
              </p>
            </div>

            <div className="space-y-12">
              <div className="flex items-start space-x-8">
                <div className="w-12 h-12 rounded-full border border-zinc-100 flex items-center justify-center flex-shrink-0">
                  <Mail size={18} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2">Email Inquiries</h4>
                  <p className="text-sm font-medium">concierge@aetherarchive.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-8">
                <div className="w-12 h-12 rounded-full border border-zinc-100 flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={18} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2">WhatsApp Concierge</h4>
                  <p className="text-sm font-medium">+44 (0) 789 456 123</p>
                  <button className="mt-4 text-[10px] uppercase font-bold tracking-widest border-b border-brand-black pb-1">Start Chat</button>
                </div>
              </div>

              <div className="flex items-start space-x-8">
                <div className="w-12 h-12 rounded-full border border-zinc-100 flex items-center justify-center flex-shrink-0">
                   <MapPin size={18} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2">Studio Headquarters</h4>
                  <p className="text-sm font-medium">Rua da Alegria, 456<br />4000-044 Porto, Portugal</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-50 p-12 md:p-20"
          >
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-zinc-200 py-4 text-sm focus:outline-none focus:border-brand-black transition-colors"
                  placeholder="Alexander Aether"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Email Address</label>
                <input 
                   type="email" 
                   className="w-full bg-transparent border-b border-zinc-200 py-4 text-sm focus:outline-none focus:border-brand-black transition-colors"
                   placeholder="alex@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Topic</label>
                <select className="w-full bg-transparent border-b border-zinc-200 py-4 text-sm focus:outline-none focus:border-brand-black transition-colors appearance-none">
                  <option>Order Inquiry</option>
                  <option>Sizing Assistance</option>
                  <option>Return/Exchange</option>
                  <option>Collaboration</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Detailed Message</label>
                <textarea 
                   rows={4}
                   className="w-full bg-transparent border-b border-zinc-200 py-4 text-sm focus:outline-none focus:border-brand-black transition-colors resize-none"
                   placeholder="How can we assist you?"
                />
              </div>
              <Button size="full" className="h-16">Send Message</Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
