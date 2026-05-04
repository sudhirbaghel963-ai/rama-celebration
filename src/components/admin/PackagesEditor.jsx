import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';

export default function PackagesEditor() {
  const { data, updateSection } = useStore();
  const [items, setItems] = useState(data.packages);

  const handleSave = () => {
    updateSection('packages', items);
    toast.success('Packages updated successfully');
  };

  const updatePkg = (id, field, value) => {
    setItems(items.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const updateFeature = (pkgId, fIdx, val) => {
    setItems(items.map(p => {
      if (p.id !== pkgId) return p;
      const newF = [...p.features];
      newF[fIdx] = val;
      return { ...p, features: newF };
    }));
  };

  const addFeature = (pkgId) => {
    setItems(items.map(p => p.id === pkgId ? { ...p, features: [...p.features, "New Feature"] } : p));
  };

  const removeFeature = (pkgId, fIdx) => {
    setItems(items.map(p => {
      if (p.id !== pkgId) return p;
      const newF = p.features.filter((_, i) => i !== fIdx);
      return { ...p, features: newF };
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-6xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-[#1A0F05]">Edit Packages</h2>
        <button onClick={handleSave} className="bg-[#C9A84C] hover:bg-[#B09240] text-white px-4 py-2 rounded-md transition-colors">
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {items.map((pkg) => (
          <div key={pkg.id} className={`p-5 rounded-lg border ${pkg.isPopular ? 'border-[#C9A84C] bg-[#FFFBF0]' : 'border-gray-200 bg-gray-50'}`}>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Package Name</label>
                <input type="text" value={pkg.name} onChange={e => updatePkg(pkg.id, 'name', e.target.value)} className="w-full p-2 border rounded" />
              </div>
              <div className="flex gap-2">
                <div className="w-1/3">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Currency</label>
                  <input type="text" value={pkg.priceUnit} onChange={e => updatePkg(pkg.id, 'priceUnit', e.target.value)} className="w-full p-2 border rounded" />
                </div>
                <div className="w-2/3">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Price</label>
                  <input type="text" value={pkg.price} onChange={e => updatePkg(pkg.id, 'price', e.target.value)} className="w-full p-2 border rounded" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Guest Capacity Label</label>
                <input type="text" value={pkg.guests} onChange={e => updatePkg(pkg.id, 'guests', e.target.value)} className="w-full p-2 border rounded" />
              </div>
              
              <label className="flex items-center text-sm font-medium mt-4 bg-white p-2 rounded border">
                <input type="checkbox" checked={pkg.isPopular} onChange={e => updatePkg(pkg.id, 'isPopular', e.target.checked)} className="mr-2" />
                Mark as "Most Popular"
              </label>

              <div className="mt-6 border-t pt-4">
                <label className="flex justify-between items-center text-xs font-medium text-gray-500 mb-2">
                  Features List
                  <button onClick={() => addFeature(pkg.id)} className="text-[#C9A84C] hover:text-[#1A0F05] flex items-center"><Plus size={14}/> Add</button>
                </label>
                <div className="space-y-2">
                  {pkg.features.map((f, i) => (
                    <div key={i} className="flex gap-2">
                      <input type="text" value={f} onChange={e => updateFeature(pkg.id, i, e.target.value)} className="flex-1 p-1.5 text-sm border rounded" />
                      <button onClick={() => removeFeature(pkg.id, i)} className="text-red-400 hover:text-red-600"><Trash2 size={16}/></button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
