import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';

export default function FooterSettings() {
  const { data, updateSection } = useStore();
  const [formData, setFormData] = useState(data.footer);

  const handleSave = () => {
    updateSection('footer', formData);
    toast.success('Footer settings updated');
  };

  const updateLinkList = (listName, index, field, value) => {
    const newList = [...formData[listName]];
    newList[index][field] = value;
    setFormData({ ...formData, [listName]: newList });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-[#1A0F05]">Footer Settings</h2>
        <button onClick={handleSave} className="bg-[#C9A84C] hover:bg-[#B09240] text-white px-4 py-2 rounded-md transition-colors">
          Save Changes
        </button>
      </div>

      <div className="space-y-6">
        <div><label className="block text-sm font-medium mb-1">Tagline</label><input type="text" value={formData.tagline} onChange={e => setFormData({...formData, tagline: e.target.value})} className="w-full p-2 border rounded" /></div>
        <div><label className="block text-sm font-medium mb-1">Copyright Text</label><input type="text" value={formData.copyright} onChange={e => setFormData({...formData, copyright: e.target.value})} className="w-full p-2 border rounded" /></div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t">
          <div>
            <h3 className="font-bold mb-3 text-sm uppercase text-gray-500">Quick Links</h3>
            <div className="space-y-2">
              {formData.quickLinks.map((link, i) => (
                <div key={i}><input type="text" value={link.name} onChange={e => updateLinkList('quickLinks', i, 'name', e.target.value)} className="w-full p-1 border rounded text-sm" /></div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-3 text-sm uppercase text-gray-500">Event Types</h3>
            <div className="space-y-2">
              {formData.eventTypes.map((link, i) => (
                <div key={i}><input type="text" value={link.name} onChange={e => updateLinkList('eventTypes', i, 'name', e.target.value)} className="w-full p-1 border rounded text-sm" /></div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-3 text-sm uppercase text-gray-500">Celebrations</h3>
            <div className="space-y-2">
              {formData.celebrations.map((link, i) => (
                <div key={i}><input type="text" value={link.name} onChange={e => updateLinkList('celebrations', i, 'name', e.target.value)} className="w-full p-1 border rounded text-sm" /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
