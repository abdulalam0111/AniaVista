import { ArrowRight, Phone, Mail, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center mix-blend-luminosity opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-4 block">Let's Connect</span>
        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">Begin your journey</h2>
        <p className="text-white/40 text-sm mb-10 max-w-lg mx-auto leading-relaxed">
          Reach out to our dedicated concierge team to start planning your bespoke luxury experience. We are here to answer your queries and craft the perfect itinerary.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
          <a href="tel:+48692171705" className="flex items-center gap-2 text-white hover:text-[#D4AF37] transition-colors text-sm">
            <Phone className="w-4 h-4" />
            <span>+48 692171705</span>
          </a>
          <a href="mailto:info@aniavista.com" className="flex items-center gap-2 text-white hover:text-[#D4AF37] transition-colors text-sm">
            <Mail className="w-4 h-4" />
            <span>info@aniavista.com</span>
          </a>
          <a href="https://wa.me/48692171705" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:text-[#D4AF37] transition-colors text-sm">
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        <form className="max-w-2xl mx-auto text-left space-y-6 bg-[#111]/80 backdrop-blur-md p-8 md:p-12 border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-[9px] uppercase tracking-widest text-white/40">Full Name</label>
              <input 
                type="text" 
                id="name"
                className="w-full bg-transparent border-b border-white/20 focus:border-[#D4AF37] py-3 text-white outline-none transition-colors text-sm"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-[9px] uppercase tracking-widest text-white/40">Email Address</label>
              <input 
                type="email" 
                id="email"
                className="w-full bg-transparent border-b border-white/20 focus:border-[#D4AF37] py-3 text-white outline-none transition-colors text-sm"
                placeholder="john@example.com"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="destination" className="text-[9px] uppercase tracking-widest text-white/40">Destination of Interest</label>
            <input 
              type="text" 
              id="destination"
              className="w-full bg-transparent border-b border-white/20 focus:border-[#D4AF37] py-3 text-white outline-none transition-colors text-sm"
              placeholder="e.g. Cinque Terre, Santorini, Kyoto"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-[9px] uppercase tracking-widest text-white/40">Your Inquiry</label>
            <textarea 
              id="message"
              rows={4}
              className="w-full bg-transparent border-b border-white/20 focus:border-[#D4AF37] py-3 text-white outline-none transition-colors text-sm resize-none"
              placeholder="Tell us about your dream vacation, preferences, and any particular requirements..."
            />
          </div>

          <button type="button" className="w-full py-4 mt-4 bg-[#D4AF37] text-black text-[11px] uppercase font-bold tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2 group">
            Send Inquiry
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </section>
  );
}
