import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';

export default function ContactInfoEditor() {
  const { data, updateSection } = useStore();
  const [formData, setFormData] = useState(data.contact);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSave = () => {
    updateSection('contact', formData);
    toast.success('Contact info updated successfully');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-[#1A0F05]">Edit Contact Info</h2>
        <button onClick={handleSave} className="bg-[#C9A84C] hover:bg-[#B09240] text-white px-4 py-2 rounded-md transition-colors">
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div><label className="block text-sm font-medium mb-1">Headline</label><input type="text" name="headline" value={formData.headline} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        <div><label className="block text-sm font-medium mb-1">Phone</label><input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        <div><label className="block text-sm font-medium mb-1">Email</label><input type="text" name="email" value={formData.email} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        <div><label className="block text-sm font-medium mb-1">WhatsApp</label><input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Address</label><input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        
        <div className="md:col-span-2 pt-4 border-t mt-2">
          <h3 className="font-bold mb-4">Social Media Links</h3>
        </div>
        <div><label className="block text-sm font-medium mb-1">Instagram URL</label><input type="text" name="instagram" value={formData.instagram} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        <div><label className="block text-sm font-medium mb-1">Facebook URL</label><input type="text" name="facebook" value={formData.facebook} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        <div><label className="block text-sm font-medium mb-1">YouTube URL</label><input type="text" name="youtube" value={formData.youtube} onChange={handleChange} className="w-full p-2 border rounded" /></div>
      </div>
    </div>
  );
}
