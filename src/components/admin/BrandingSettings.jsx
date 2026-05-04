import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';

export default function BrandingSettings() {
  const { data, updateSection } = useStore();
  const [formData, setFormData] = useState(data.branding);

  const handleSave = () => {
    updateSection('branding', formData);
    toast.success('Branding updated');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-2xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-[#1A0F05]">Branding Settings</h2>
        <button onClick={handleSave} className="bg-[#C9A84C] hover:bg-[#B09240] text-white px-4 py-2 rounded-md transition-colors">
          Save Changes
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-1">Site Logo Text</label>
          <input type="text" value={formData.logo} onChange={e => setFormData({...formData, logo: e.target.value})} className="w-full p-2 border rounded font-serif text-lg" />
          <p className="text-xs text-gray-500 mt-1">This appears in the Admin sidebar and Footer.</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Primary Color</label>
            <div className="flex items-center gap-2">
              <input type="color" value={formData.primaryColor} onChange={e => setFormData({...formData, primaryColor: e.target.value})} className="h-10 w-10 border rounded p-1 cursor-pointer" />
              <input type="text" value={formData.primaryColor} onChange={e => setFormData({...formData, primaryColor: e.target.value})} className="flex-1 p-2 border rounded font-mono text-sm uppercase" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Background Color</label>
            <div className="flex items-center gap-2">
              <input type="color" value={formData.bgColor} onChange={e => setFormData({...formData, bgColor: e.target.value})} className="h-10 w-10 border rounded p-1 cursor-pointer" />
              <input type="text" value={formData.bgColor} onChange={e => setFormData({...formData, bgColor: e.target.value})} className="flex-1 p-2 border rounded font-mono text-sm uppercase" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
