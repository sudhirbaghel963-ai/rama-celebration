import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { Trash2, Edit2, Plus, ArrowUp, ArrowDown } from 'lucide-react';

export default function ServicesManager() {
  const { data, updateSection } = useStore();
  const [items, setItems] = useState(data.services);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const handleSave = () => {
    updateSection('services', items);
    toast.success('Services updated successfully');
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
    if(window.confirm("Delete this service?")) {
      setItems(items.filter(v => v.id !== id));
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({ ...item });
  };

  const saveEdit = () => {
    setItems(items.map(v => v.id === editingId ? editForm : v));
    setEditingId(null);
    setEditForm(null);
  };

  const addNew = () => {
    const newId = Math.max(...items.map(v => v.id), 0) + 1;
    const newItem = { id: newId, name: "New Service", icon: "Star", description: "" };
    setItems([...items, newItem]);
    startEdit(newItem);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-[#1A0F05]">Manage Services</h2>
        <div className="space-x-3">
          <button onClick={addNew} className="border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-white px-4 py-2 rounded-md transition-colors">
            <Plus size={18} className="inline mr-1"/> Add Service
          </button>
          <button onClick={handleSave} className="bg-[#C9A84C] hover:bg-[#B09240] text-white px-4 py-2 rounded-md transition-colors">
            Save Changes
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={item.id} className="border border-gray-200 p-4 rounded-md flex items-center gap-4">
            
            {editingId === item.id ? (
              <div className="flex-1 space-y-3 w-full">
                <input type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} className="w-full p-2 border rounded" placeholder="Service Name" />
                <input type="text" value={editForm.icon} onChange={e => setEditForm({...editForm, icon: e.target.value})} className="w-full p-2 border rounded" placeholder="Lucide Icon Name (e.g., Star, Music)" />
                <textarea value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} className="w-full p-2 border rounded" placeholder="Description"></textarea>
                <button onClick={saveEdit} className="bg-green-600 text-white px-3 py-1 rounded text-sm">Save</button>
              </div>
            ) : (
              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-sm text-gray-500 mb-1">Icon: {item.icon}</p>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            )}

            {!editingId && (
              <div className="flex items-center space-x-2">
                <button onClick={() => moveItem(idx, -1)} className="p-2 text-gray-400 hover:text-gray-800 disabled:opacity-30" disabled={idx === 0}><ArrowUp size={18}/></button>
                <button onClick={() => moveItem(idx, 1)} className="p-2 text-gray-400 hover:text-gray-800 disabled:opacity-30" disabled={idx === items.length - 1}><ArrowDown size={18}/></button>
                <button onClick={() => startEdit(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit2 size={18}/></button>
                <button onClick={() => deleteItem(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 size={18}/></button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
