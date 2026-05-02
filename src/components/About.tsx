import { Compass } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#0a0a0a] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <div className="flex justify-center mb-6">
          <Compass className="w-8 h-8 text-[#D4AF37]" strokeWidth={1} />
        </div>
        <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-8 block">About AniaVista</span>
        
        <h2 className="font-serif text-3xl md:text-5xl mb-10 leading-tight">
          We believe travel is an art form—a meticulously crafted symphony of culture, luxury, and untamed beauty.
        </h2>
        
        <div className="w-px h-20 bg-gradient-to-b from-[#D4AF37] to-transparent mx-auto mb-10 opacity-50" />
        
        <p className="text-white/60 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          At AniaVista, we don't just book trips; we orchestrate life-altering experiences. 
          Born from a passion for the extraordinary, our mission is to unlock the world's most 
          exclusive destinations and present them to you with uncompromising elegance. 
          From hidden Mediterranean coves to the vibrant heart of ancient cities, we weave 
          together authentic local insights with world-class luxury, ensuring every moment of 
          your journey is nothing short of legendary.
        </p>
      </div>
    </section>
  );
}
