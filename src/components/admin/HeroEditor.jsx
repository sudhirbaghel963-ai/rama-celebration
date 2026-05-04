import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';

export default function HeroEditor() {
  const { data, updateSection } = useStore();
  const [formData, setFormData] = useState(data.hero);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateSection('hero', formData);
    toast.success('Hero section updated successfully');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-[#1A0F05]">Edit Hero Section</h2>
        <button 
          onClick={handleSave}
          className="bg-[#C9A84C] hover:bg-[#B09240] text-white px-4 py-2 rounded-md transition-colors"
        >
          Save Changes
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
          <input 
            type="text" 
            name="headline"
            value={formData.headline}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#C9A84C] focus:border-[#C9A84C] outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Subheading</label>
          <textarea 
            name="subheading"
            value={formData.subheading}
            onChange={handleChange}
            rows="2"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#C9A84C] focus:border-[#C9A84C] outline-none"
          ></textarea>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Button 1 Label</label>
            <input 
              type="text" 
              name="button1Label"
              value={formData.button1Label}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Button 1 Link</label>
            <input 
              type="text" 
              name="button1Link"
              value={formData.button1Link}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Button 2 Label</label>
            <input 
              type="text" 
              name="button2Label"
              value={formData.button2Label}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Button 2 Link</label>
            <input 
              type="text" 
              name="button2Link"
              value={formData.button2Link}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Background Image URL</label>
          <input 
            type="text" 
            name="backgroundImage"
            value={formData.backgroundImage}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
          />
          <div className="mt-4">
            <p className="text-sm text-gray-500 mb-2">Preview:</p>
            <img 
              src={formData.backgroundImage} 
              alt="Hero Preview" 
              className="w-full h-48 object-cover rounded-md"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/800x400?text=Invalid+Image+URL' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
