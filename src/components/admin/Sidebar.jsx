import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  Info, 
  MapPin, 
  Settings, 
  Camera, 
  Package, 
  MessageSquare, 
  Phone, 
  Type 
} from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function Sidebar() {
  const { data } = useStore();
  
  const links = [
    { to: '/admin/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/admin/hero', icon: <ImageIcon size={20} />, label: 'Hero' },
    { to: '/admin/about', icon: <Info size={20} />, label: 'About' },
    { to: '/admin/venues', icon: <MapPin size={20} />, label: 'Venues' },
    { to: '/admin/services', icon: <Settings size={20} />, label: 'Services' },
    { to: '/admin/gallery', icon: <Camera size={20} />, label: 'Gallery' },
    { to: '/admin/packages', icon: <Package size={20} />, label: 'Packages' },
    { to: '/admin/testimonials', icon: <MessageSquare size={20} />, label: 'Testimonials' },
    { to: '/admin/contact', icon: <Phone size={20} />, label: 'Contact Info' },
    { to: '/admin/footer', icon: <LayoutDashboard size={20} />, label: 'Footer' },
    { to: '/admin/branding', icon: <Type size={20} />, label: 'Branding' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#1A0F05]">
      <div className="p-6">
        <h2 className="text-2xl font-serif text-[#C9A84C]">{data.branding.logo || "Rama Celebration"}</h2>
        <p className="text-xs text-gray-400 mt-1">Admin Panel</p>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) => 
                  `flex items-center px-3 py-2.5 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-[#C9A84C] text-[#1A0F05] font-medium' 
                      : 'text-gray-300 hover:bg-[#2A1F15] hover:text-white'
                  }`
                }
                end={link.to === '/admin/dashboard'}
              >
                <span className="mr-3">{link.icon}</span>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-[#2A1F15]">
        <a 
          href="/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full py-2 px-4 bg-[#2A1F15] hover:bg-[#3A2F25] text-white rounded-lg transition-colors text-sm"
        >
          View Public Site
        </a>
      </div>
    </div>
  );
}
