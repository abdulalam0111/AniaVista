import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const destinations = [
  {
    id: 1,
    title: 'Greece',
    subtitle: 'Where myth meets azure seas',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['Coastal', 'Culture'],
    price: 3500
  },
  {
    id: 2,
    title: 'Paris',
    subtitle: 'Art, romance, and fine dining',
    image: 'https://images.unsplash.com/photo-1613476797072-780887342728?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tags: ['Architecture', 'Cuisine'],
    price: 4200
  },
  {
    id: 3,
    title: 'Egypt',
    subtitle: 'Timeless wonders of the world',
    image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['History', 'Desert'],
    price: 2800
  },
  {
    id: 4,
    title: 'Maldives',
    subtitle: 'Your private paradise awaits',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['Luxury', 'Resort'],
    price: 6500
  },
  {
    id: 5,
    title: 'Dubai',
    subtitle: 'Futuristic luxury and desert charm',
    image: 'https://images.unsplash.com/photo-1651467606797-e1c660cf3fda?q=80&w=893&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tags: ['Cityscape', 'Luxury'],
    price: 5000
  },
  {
    id: 6,
    title: 'New York',
    subtitle: 'The city that never sleeps',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['Urban', 'Culture'],
    price: 3800
  },
  {
    id: 7,
    title: 'London',
    subtitle: 'Historic grandeur meets modern life',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['Architecture', 'History'],
    price: 4000
  },
  {
    id: 8,
    title: 'Budapest',
    subtitle: 'Thermal baths and stunning views',
    image: 'https://images.unsplash.com/photo-1582063411725-9d0778d662de?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tags: ['Heritage', 'Wellness'],
    price: 2200
  },
  {
    id: 9,
    title: 'Venice',
    subtitle: 'A romantic journey through canals',
    image: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['Romance', 'Coastal'],
    price: 3600
  },
  {
    id: 10,
    title: 'Switzerland',
    subtitle: 'Alpine majesty and pristine nature',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['Nature', 'Skiing'],
    price: 4800
  },
  {
    id: 11,
    title: 'Nepal',
    subtitle: 'Spiritual heights and mountain peaks',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['Adventure', 'Spiritual'],
    price: 2900
  }
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-4xl md:text-6xl mb-4 text-white">Curated Escapes</h2>
            <p className="text-white/40 text-sm max-w-md leading-relaxed">Handpicked locations that offer more than just a vacation, they offer a transformation.</p>
          </div>
          <button className="hidden md:inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-colors text-white text-center">
            View All Destinations
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, i) => (
            <motion.div 
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-6 border border-white/5 bg-neutral-900">
                <img 
                  src={dest.image} 
                  alt={dest.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-80 mix-blend-luminosity group-hover:mix-blend-normal"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  {dest.tags.map(tag => (
                    <span key={tag} className="text-[9px] uppercase tracking-widest text-[#D4AF37]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="font-serif text-2xl mb-1 italic flex items-center justify-between text-white">
                {dest.title}
                <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
              </h3>
              <p className="text-white/40 text-sm max-w-xs mb-4">{dest.subtitle}</p>
            </motion.div>
          ))}
        </div>
        
        <button className="md:hidden mt-10 w-full inline-flex justify-center items-center gap-2 px-6 py-4 border border-white/20 text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-colors text-white">
          View All Destinations
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
