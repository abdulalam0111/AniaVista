import { motion } from 'motion/react';
import { ArrowRight, Globe, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20">
      {/* Background layer */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
         <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.15 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center grayscale"
         />
         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-[9px] font-bold tracking-[0.3em] mb-6 uppercase backdrop-blur-sm">
            <Globe className="w-4 h-4" />
            <span>Discover the Extraordinary</span>
          </div>
          <h1 className="font-serif text-6xl md:text-8xl leading-[0.9] tracking-tight mb-8 text-white">
            See the world, <br />
            <span className="italic font-light text-white/40">differently.</span>
          </h1>
          <p className="text-sm text-white/40 max-w-md mb-10 leading-relaxed">
            Let AniaVista guide your next great story with bespoke travel experiences tailored to your wildest imaginations.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black text-[11px] font-bold uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group">
              <span>Start Planning</span>
              <div className="w-6 h-6 rounded-full bg-black/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                 <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 text-white text-[11px] uppercase font-bold tracking-widest rounded-full hover:bg-white/[0.08] hover:border-white/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group">
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
              </div>
              <span>Watch Video</span>
            </button>
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.4 }}
           className="relative aspect-[3/4] md:aspect-auto md:h-[600px] border border-white/5 overflow-hidden bg-neutral-900"
        >
          <img 
            src="https://plus.unsplash.com/premium_photo-1661962364570-b9dba53959de?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Cinque Terre, Italy" 
            className="w-full h-full object-cover mix-blend-luminosity opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/5 backdrop-blur-sm border border-white/10 text-white">
             <div className="flex justify-between items-end">
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-[#D4AF37] mb-1">Featured Destination</p>
                  <h3 className="font-serif text-3xl italic">Cinque Terre, Italy</h3>
                </div>
                <button className="p-3 border border-white/20 text-white hover:bg-white hover:text-black transition-colors">
                   <ArrowRight className="w-5 h-5" />
                </button>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
