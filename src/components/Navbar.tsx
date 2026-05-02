import { Menu, X, Plane, Phone, Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10">
      <div className="w-full px-6 md:px-12 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group flex-shrink-0">
          <Plane className="w-6 h-6 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-xl font-light tracking-[0.2em] uppercase hidden sm:block">AniaVista</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center justify-center flex-1 gap-6 xl:gap-10 text-[10px] uppercase tracking-widest text-white/60 mx-4">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#destinations" className="hover:text-white transition-colors">Destinations</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        {/* Desktop Top Right Contact Options */}
        <div className="hidden lg:flex items-center justify-end gap-4 xl:gap-6 text-[10px] uppercase tracking-widest text-white/80">
          <a href="tel:+48692171705" className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors">
            <Phone className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">+48 692171705</span>
          </a>
          <a href="mailto:info@aniavista.com" className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors">
            <Mail className="w-3.5 h-3.5" />
          </a>
          <a href="https://wa.me/48692171705" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors">
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">WhatsApp</span>
          </a>
          <a href="#contact" className="ml-2 px-5 py-2.5 border-2 border-[#D4AF37] text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors rounded-full flex gap-2 items-center">
            Connect With An Expert
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 ml-auto" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden absolute top-20 left-0 right-0 max-h-[calc(100vh-80px)] overflow-y-auto bg-[#0a0a0a] border-b border-white/10 p-6 flex flex-col gap-6 text-[10px] uppercase tracking-widest text-white/60"
          >
            <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-white">About</a>
            <a href="#destinations" onClick={() => setIsOpen(false)} className="hover:text-white">Destinations</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="hover:text-white">Services</a>
            <a href="#faq" onClick={() => setIsOpen(false)} className="hover:text-white">FAQ</a>
            
            <div className="w-full h-px bg-white/10 my-2"></div>
            
            <a href="tel:+48692171705" className="flex items-center gap-3 text-white hover:text-[#D4AF37]">
              <Phone className="w-4 h-4" />
              <span>+48 692171705</span>
            </a>
            <a href="mailto:info@aniavista.com" className="flex items-center gap-3 text-white hover:text-[#D4AF37]">
              <Mail className="w-4 h-4" />
              <span>info@aniavista.com</span>
            </a>
            <a href="https://wa.me/48692171705" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white hover:text-[#D4AF37]">
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            
            <a href="#contact" onClick={() => setIsOpen(false)} className="mt-4 w-full text-center px-6 py-4 bg-[#D4AF37] text-black font-bold uppercase tracking-widest hover:bg-white transition-colors">
              Connect With An Expert
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
