import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';

export default function AboutEditor() {
  const { data, updateSection } = useStore();
  const [formData, setFormData] = useState(data.about);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStatChange = (index, field, value) => {
    const newStats = [...formData.stats];
    newStats[index][field] = value;
    setFormData({ ...formData, stats: newStats });
  };

  const handleSave = () => {
    updateSection('about', formData);
    toast.success('About section updated successfully');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-[#1A0F05]">Edit About Section</h2>
        <button 
          onClick={handleSave}
          className="bg-[#C9A84C] hover:bg-[#B09240] text-white px-4 py-2 rounded-md transition-colors"
        >
          Save Changes
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Section Heading/Badge</label>
          <input 
            type="text" 
            name="heading"
            value={formData.heading}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Paragraph 1</label>
          <textarea 
            name="paragraph1"
            value={formData.paragraph1}
            onChange={handleChange}
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
          ></textarea>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Paragraph 2</label>
          <textarea 
            name="paragraph2"
            value={formData.paragraph2}
            onChange={handleChange}
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
          ></textarea>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4">Stats</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formData.stats.map((stat, idx) => (
              <div key={idx} className="p-4 border border-gray-200 rounded-md">
                <div className="mb-2">
                  <label className="block text-xs text-gray-500 mb-1">Stat Label</label>
                  <input 
                    type="text" 
                    value={stat.label}
                    onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Stat Number</label>
                  <input 
                    type="text" 
                    value={stat.number}
                    onChange={(e) => handleStatChange(idx, 'number', e.target.value)}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
          <input 
            type="text" 
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
          />
        </div>
      </div>
    </div>
  );
}
