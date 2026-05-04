import React from 'react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

export default function Services() {
  const { data } = useStore();

  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon size={32} className="text-[#C9A84C]" /> : <LucideIcons.Star size={32} className="text-[#C9A84C]" />;
  };

  return (
    <section id="services" className="py-24 bg-[#1A0F05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#FBF6EE] mb-4">Exquisite Services</h2>
          <div className="w-24 h-1 bg-[#C9A84C] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group p-8 border border-white/10 rounded-sm hover:border-[#C9A84C] transition-colors duration-300 flex flex-col items-center text-center bg-[#2A1F15]"
            >
              <div className="w-16 h-16 rounded-full bg-[#1A0F05] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(201,168,76,0.2)]">
                {getIcon(service.icon)}
              </div>
              <h3 className="text-xl font-serif text-[#FBF6EE] mb-3">{service.name}</h3>
              <p className="text-gray-400 font-light text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
