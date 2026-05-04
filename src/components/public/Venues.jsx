import React from 'react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';

export default function Venues() {
  const { data } = useStore();

  return (
    <section id="venues" className="py-24 bg-[#1A0F05] relative">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#C9A84C 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#FBF6EE] mb-4">Our Magnificent Venues</h2>
          <div className="w-24 h-1 bg-[#C9A84C] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.venues.map((venue, idx) => (
            <motion.div 
              key={venue.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-[#2A1F15] rounded-sm overflow-hidden group border border-white/10 hover:border-[#C9A84C]/50 transition-colors"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={venue.image} 
                  alt={venue.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-[#C9A84C] text-[#1A0F05] px-3 py-1 rounded-sm text-sm font-medium flex items-center gap-1 shadow-lg">
                  <Users size={16} />
                  {venue.capacity}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif text-[#FBF6EE] mb-3">{venue.name}</h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed">
                  {venue.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
