import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { Trash2, Edit2, Plus } from 'lucide-react';

export default function TestimonialsManager() {
  const { data, updateSection } = useStore();
  const [items, setItems] = useState(data.testimonials);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const handleSave = () => {
    updateSection('testimonials', items);
    toast.success('Testimonials updated successfully');
  };

  const deleteItem = (id) => {
    if(window.confirm("Delete this testimonial?")) {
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
    const newItem = { id: newId, name: "Couple Name", event: "Event Type", review: "Write review here..." };
    setItems([...items, newItem]);
    startEdit(newItem);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-[#1A0F05]">Manage Testimonials</h2>
        <div className="space-x-3">
          <button onClick={addNew} className="border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-white px-4 py-2 rounded-md transition-colors">
            <Plus size={18} className="inline mr-1"/> Add New
          </button>
          <button onClick={handleSave} className="bg-[#C9A84C] hover:bg-[#B09240] text-white px-4 py-2 rounded-md transition-colors">
            Save Changes
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="border border-gray-200 p-4 rounded-md">
            
            {editingId === item.id ? (
              <div className="space-y-3 w-full">
                <input type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} className="w-full p-2 border rounded font-bold" placeholder="Couple Name" />
                <input type="text" value={editForm.event} onChange={e => setEditForm({...editForm, event: e.target.value})} className="w-full p-2 border rounded text-sm text-gray-600" placeholder="Event (e.g., Wedding, Dec 2024)" />
                <textarea value={editForm.review} onChange={e => setEditForm({...editForm, review: e.target.value})} rows="3" className="w-full p-2 border rounded italic" placeholder="Review content..."></textarea>
                <button onClick={saveEdit} className="bg-green-600 text-white px-3 py-1 rounded text-sm mt-2">Save Details</button>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-sm text-[#C9A84C] mb-2">{item.event}</p>
                  <p className="text-gray-600 italic">"{item.review}"</p>
                </div>
                <div className="flex space-x-2 ml-4">
                  <button onClick={() => startEdit(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit2 size={18}/></button>
                  <button onClick={() => deleteItem(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 size={18}/></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
