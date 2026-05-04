import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Contact() {
  const { data } = useStore();
  const { contact } = data;
  const [formData, setFormData] = useState({ name: '', phone: '', date: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thank you! Our team will contact you shortly.");
    setFormData({ name: '', phone: '', date: '' });
  };

  return (
    <section id="contact" className="relative py-24 bg-gradient-to-br from-[#6B1A1A] to-[#1A0F05] overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M54.627 0l.83.83-54.627 54.627-.83-.83L54.627 0zM0 54.627l.83-.83L55.457 60l-.83.83L0 54.627zM54.627 60l.83-.83L.83 4.543 0 5.373 54.627 60zM0 5.373l.83.83L55.457 0l-.83-.83L0 5.373z\' fill=\'%23C9A84C\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-[#FBF6EE] mb-6">{contact.headline}</h2>
            <p className="text-[#FBF6EE]/80 font-light mb-10 text-lg">
              Reach out to our expert wedding planners to schedule a tour of our magnificent resort and start planning your perfect day.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="text-[#C9A84C] mt-1 mr-4 flex-shrink-0" size={24} />
                <p className="text-[#FBF6EE]">{contact.address}</p>
              </div>
              <div className="flex items-center">
                <Phone className="text-[#C9A84C] mr-4 flex-shrink-0" size={24} />
                <p className="text-[#FBF6EE]">{contact.phone}</p>
              </div>
              <div className="flex items-center">
                <Mail className="text-[#C9A84C] mr-4 flex-shrink-0" size={24} />
                <p className="text-[#FBF6EE]">{contact.email}</p>
              </div>
              <div className="flex items-center">
                <MessageCircle className="text-[#C9A84C] mr-4 flex-shrink-0" size={24} />
                <p className="text-[#FBF6EE]">WhatsApp: {contact.whatsapp}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 bg-white p-8 rounded-sm shadow-2xl"
          >
            <h3 className="text-2xl font-serif text-[#1A0F05] mb-6 text-center">Request a Callback</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-[#C9A84C] focus:border-[#C9A84C] outline-none transition-colors"
                  placeholder="Rahul Sharma"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-[#C9A84C] focus:border-[#C9A84C] outline-none transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tentative Wedding Date</label>
                <input 
                  type="date" 
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-[#C9A84C] focus:border-[#C9A84C] outline-none transition-colors"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-[#1A0F05] text-[#C9A84C] font-medium rounded-sm uppercase tracking-widest hover:bg-[#C9A84C] hover:text-[#1A0F05] transition-colors duration-300"
              >
                Request Callback
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
