import React, { useEffect, useState } from 'react';
import { useNavigate, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import Sidebar from '../components/admin/Sidebar';
import HeroEditor from '../components/admin/HeroEditor';
import AboutEditor from '../components/admin/AboutEditor';
import VenuesManager from '../components/admin/VenuesManager';
import ServicesManager from '../components/admin/ServicesManager';
import GalleryManager from '../components/admin/GalleryManager';
import PackagesEditor from '../components/admin/PackagesEditor';
import TestimonialsManager from '../components/admin/TestimonialsManager';
import ContactInfoEditor from '../components/admin/ContactInfoEditor';
import FooterSettings from '../components/admin/FooterSettings';
import BrandingSettings from '../components/admin/BrandingSettings';
import { Menu, LogOut } from 'lucide-react';
import { useStore } from '../store/useStore';

function DashboardHome() {
  const { data } = useStore();
  return (
    <div>
      <h1 className="text-3xl font-serif text-[#1A0F05] mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Venues" value={data.venues.length} />
        <StatCard title="Total Packages" value={data.packages.length} />
        <StatCard title="Gallery Images" value={data.gallery.length} />
        <StatCard title="Testimonials" value={data.testimonials.length} />
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <p className="text-3xl font-serif text-[#C9A84C] mt-2">{value}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const isAuth = localStorage.getItem('adminAuth');
    if (!isAuth) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-[#1A0F05] text-white transform transition-transform duration-300 lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 lg:px-8">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <Menu size={24} />
          </button>
          
          <div className="ml-auto flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700">Admin</span>
            <button 
              onClick={handleLogout}
              className="flex items-center text-sm text-red-600 hover:text-red-800 transition-colors"
            >
              <LogOut size={16} className="mr-1" /> Logout
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 lg:p-8">
          <Routes>
            <Route path="dashboard" element={<DashboardHome />} />
            <Route path="hero" element={<HeroEditor />} />
            <Route path="about" element={<AboutEditor />} />
            <Route path="venues" element={<VenuesManager />} />
            <Route path="services" element={<ServicesManager />} />
            <Route path="gallery" element={<GalleryManager />} />
            <Route path="packages" element={<PackagesEditor />} />
            <Route path="testimonials" element={<TestimonialsManager />} />
            <Route path="contact" element={<ContactInfoEditor />} />
            <Route path="footer" element={<FooterSettings />} />
            <Route path="branding" element={<BrandingSettings />} />
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
