import React from 'react';
import { useStore } from '../../store/useStore';
import { MessageCircle } from 'lucide-react';

const Instagram = ({size}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const Facebook = ({size}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const Youtube = ({size}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>;

export default function Footer() {
  const { data } = useStore();
  const { footer, contact, branding } = data;

  return (
    <footer className="bg-[#1A0F05] text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <h3 className="text-2xl font-serif text-[#C9A84C] mb-4">{branding.logo}</h3>
            <p className="text-gray-400 font-light mb-6 text-sm leading-relaxed">
              {footer.tagline}
            </p>
            <div className="flex space-x-4">
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#2A1F15] flex items-center justify-center hover:bg-[#C9A84C] hover:text-[#1A0F05] transition-colors">
                <Instagram size={18} />
              </a>
              <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#2A1F15] flex items-center justify-center hover:bg-[#C9A84C] hover:text-[#1A0F05] transition-colors">
                <Facebook size={18} />
              </a>
              <a href={contact.youtube} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#2A1F15] flex items-center justify-center hover:bg-[#C9A84C] hover:text-[#1A0F05] transition-colors">
                <Youtube size={18} />
              </a>
              <a href={`https://wa.me/${contact.whatsapp.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#2A1F15] flex items-center justify-center hover:bg-[#C9A84C] hover:text-[#1A0F05] transition-colors">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif text-white mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {footer.quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.link} className="text-gray-400 hover:text-[#C9A84C] transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif text-white mb-6 uppercase tracking-wider">Event Types</h4>
            <ul className="space-y-3">
              {footer.eventTypes.map((event, idx) => (
                <li key={idx}>
                  <a href={event.link} className="text-gray-400 hover:text-[#C9A84C] transition-colors text-sm">
                    {event.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif text-white mb-6 uppercase tracking-wider">Celebrations</h4>
            <ul className="space-y-3">
              {footer.celebrations.map((celeb, idx) => (
                <li key={idx}>
                  <a href={celeb.link} className="text-gray-400 hover:text-[#C9A84C] transition-colors text-sm">
                    {celeb.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
