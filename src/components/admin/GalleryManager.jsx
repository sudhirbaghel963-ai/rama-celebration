import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { Trash2, Plus, ArrowUp, ArrowDown } from 'lucide-react';

export default function GalleryManager() {
  const { data, updateSection } = useStore();
  const [items, setItems] = useState(data.gallery);
  const [newImg, setNewImg] = useState({ url: '', caption: '', span: false });

  const handleSave = () => {
    updateSection('gallery', items);
    toast.success('Gallery updated successfully');
  };

  const moveItem = (index, direction) => {
    if ((direction === -1 && index === 0) || (direction === 1 && index === items.length - 1)) return;
    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[index + direction];
    newItems[index + direction] = temp;
    setItems(newItems);
  };

  const deleteItem = (id) => {
    if(window.confirm("Delete this image?")) {
      setItems(items.filter(v => v.id !== id));
    }
  };

  const addNew = () => {
    if(!newImg.url) return toast.error("URL is required");
    const newId = Math.max(...items.map(v => v.id), 0) + 1;
    setItems([...items, { ...newImg, id: newId }]);
    setNewImg({ url: '', caption: '', span: false });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-5xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-[#1A0F05]">Manage Gallery</h2>
        <button onClick={handleSave} className="bg-[#C9A84C] hover:bg-[#B09240] text-white px-4 py-2 rounded-md transition-colors">
          Save Changes
        </button>
      </div>

      <div className="mb-8 p-4 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 className="font-medium mb-3">Add New Image</h3>
        <div className="flex gap-4 items-start">
          <div className="flex-1 space-y-3">
            <input type="text" value={newImg.url} onChange={e => setNewImg({...newImg, url: e.target.value})} className="w-full p-2 border rounded text-sm" placeholder="Image URL" />
            <input type="text" value={newImg.caption} onChange={e => setNewImg({...newImg, caption: e.target.value})} className="w-full p-2 border rounded text-sm" placeholder="Caption" />
            <label className="flex items-center text-sm">
              <input type="checkbox" checked={newImg.span} onChange={e => setNewImg({...newImg, span: e.target.checked})} className="mr-2" />
              Span Large (2x2 grid cell)
            </label>
          </div>
          <button onClick={addNew} className="bg-[#1A0F05] text-[#C9A84C] px-4 py-2 rounded-md h-[42px]"><Plus size={18} className="inline mr-1"/> Add</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden group">
            <div className="h-48 relative">
              <img src={item.url} className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 bg-black/50 rounded flex gap-1">
                <button onClick={() => moveItem(idx, -1)} disabled={idx === 0} className="p-1.5 text-white disabled:opacity-30"><ArrowUp size={16}/></button>
                <button onClick={() => moveItem(idx, 1)} disabled={idx === items.length - 1} className="p-1.5 text-white disabled:opacity-30"><ArrowDown size={16}/></button>
              </div>
            </div>
            <div className="p-3 bg-white flex justify-between items-center">
              <div>
                <p className="text-sm font-medium truncate w-40">{item.caption}</p>
                <p className="text-xs text-gray-500">{item.span ? "Large cell" : "Standard cell"}</p>
              </div>
              <button onClick={() => deleteItem(item.id)} className="text-red-500 hover:text-red-700 p-1"><Trash2 size={18}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
