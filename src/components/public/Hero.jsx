import React from 'react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const { data } = useStore();
  const { hero } = data;

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${hero.backgroundImage})` }}
      />
      
      <div className="absolute inset-0 z-10 bg-black/60" />

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#FBF6EE] mb-6 leading-tight"
        >
          {hero.headline}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-lg md:text-xl text-[#FBF6EE]/90 mb-10 font-light"
        >
          {hero.subheading}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href={hero.button1Link}
            className="px-8 py-3 bg-[#C9A84C] hover:bg-[#B09240] text-[#1A0F05] font-medium rounded-sm transition-colors duration-300 w-full sm:w-auto"
          >
            {hero.button1Label}
          </a>
          <a 
            href={hero.button2Link}
            className="px-8 py-3 border border-white hover:bg-white hover:text-[#1A0F05] text-white font-medium rounded-sm transition-colors duration-300 w-full sm:w-auto"
          >
            {hero.button2Label}
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 text-white flex flex-col items-center"
      >
        <span className="text-sm tracking-widest mb-2 uppercase font-light">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={24} className="text-[#C9A84C]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
