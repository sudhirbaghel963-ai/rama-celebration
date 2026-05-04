import React from 'react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';

export default function About() {
  const { data } = useStore();
  const { about } = data;

  return (
    <section id="about" className="py-24 bg-[#FBF6EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="absolute -inset-4 border-2 border-[#C9A84C] z-0 rounded-sm"></div>
            <img 
              src={about.image} 
              alt="About Rama Celebration" 
              className="w-full h-[600px] object-cover relative z-10 shadow-xl rounded-sm"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="inline-block px-4 py-1 bg-[#1A0F05] text-[#C9A84C] font-medium tracking-widest text-sm uppercase mb-6 rounded-sm">
              {about.heading}
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif text-[#1A0F05] mb-8">
              A Legacy of Grand <span className="text-[#C9A84C]">Celebrations</span>
            </h2>
            
            <p className="text-lg text-gray-700 mb-6 font-light leading-relaxed">
              {about.paragraph1}
            </p>
            
            <p className="text-lg text-gray-700 mb-12 font-light leading-relaxed">
              {about.paragraph2}
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              {about.stats.map((stat, idx) => (
                <div key={idx} className="border-l-2 border-[#C9A84C] pl-4">
                  <div className="text-3xl font-serif text-[#1A0F05] mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
