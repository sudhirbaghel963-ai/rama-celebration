import React from 'react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Packages() {
  const { data } = useStore();

  return (
    <section id="packages" className="py-24 bg-[#1A0F05] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#C9A84C 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#FBF6EE] mb-4">Curated Experiences</h2>
          <div className="w-24 h-1 bg-[#C9A84C] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {data.packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className={`relative bg-[#2A1F15] rounded-sm p-8 border ${
                pkg.isPopular ? 'border-[#C9A84C] transform scale-105 shadow-[0_0_30px_rgba(201,168,76,0.15)] z-10' : 'border-white/10'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#C9A84C] text-[#1A0F05] px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest shadow-md">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-serif text-[#FBF6EE] text-center mb-2">{pkg.name}</h3>
              <div className="text-center mb-6">
                <span className="text-4xl font-light text-[#C9A84C]">{pkg.priceUnit}{pkg.price}</span>
              </div>
              
              <div className="bg-[#1A0F05] py-2 px-4 rounded-sm text-center mb-8 border border-white/5">
                <span className="text-gray-300 text-sm">{pkg.guests}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start text-gray-400 text-sm">
                    <Check size={18} className="text-[#C9A84C] mr-3 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href="#contact"
                className={`block w-full py-3 text-center rounded-sm font-medium transition-colors ${
                  pkg.isPopular 
                    ? 'bg-[#C9A84C] text-[#1A0F05] hover:bg-[#B09240]' 
                    : 'border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#1A0F05]'
                }`}
              >
                {pkg.buttonLabel}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
