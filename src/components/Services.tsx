import { motion } from 'motion/react';
import { BedDouble, Plane, Map, ShieldCheck, GraduationCap } from 'lucide-react';

const services = [
  {
    icon: <BedDouble className="w-8 h-8" />,
    title: 'Hotel Reservations',
    description: 'Exclusive access to the worlds most extraordinary properties, from boutique retreats to grand palaces.'
  },
  {
    icon: <Map className="w-8 h-8" />,
    title: 'Tour Guide Services',
    description: 'Immersive experiences led by local experts who reveal the hidden stories of every destination.'
  },
  {
    icon: <Plane className="w-8 h-8" />,
    title: 'Flight Booking',
    description: 'Seamless travel arrangements, prioritizing comfort, convenience, and premium service.'
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: 'Travel Insurance',
    description: 'Comprehensive coverage tailored to your specific journey, giving you absolute peace of mind.'
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: 'Student Visas',
    description: 'Expert guidance and assistance for student visa applications for Europe, USA, Australia and Canada.'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-4 block">Our Expertise</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Seamless journeys from start to finish</h2>
          <p className="text-white/40 text-sm max-w-sm mx-auto leading-relaxed">We handle every intricate detail so you can focus on what truly matters: experiencing the world.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="text-[#D4AF37] mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif italic mb-4">{service.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
