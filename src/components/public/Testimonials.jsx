import React from 'react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const { data } = useStore();

  return (
    <section id="testimonials" className="py-24 bg-[#FBF6EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#1A0F05] mb-4">Words of Love</h2>
          <div className="w-24 h-1 bg-[#C9A84C] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white p-8 rounded-sm shadow-sm border-l-4 border-[#C9A84C] relative"
            >
              <Quote size={40} className="text-[#C9A84C]/20 absolute top-6 right-6" />
              <p className="text-gray-600 font-serif italic text-lg leading-relaxed mb-6 relative z-10">
                "{testimonial.review}"
              </p>
              <div>
                <h4 className="font-serif text-[#1A0F05] text-lg font-bold">{testimonial.name}</h4>
                <p className="text-sm text-[#C9A84C] uppercase tracking-wider mt-1">{testimonial.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
