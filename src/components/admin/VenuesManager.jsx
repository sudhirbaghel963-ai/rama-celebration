import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { Trash2, Edit2, Plus, ArrowUp, ArrowDown } from 'lucide-react';

export default function VenuesManager() {
  const { data, updateSection } = useStore();
  const [venues, setVenues] = useState(data.venues);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const handleSave = () => {
    updateSection('venues', venues);
    toast.success('Venues updated successfully');
  };

  const moveVenue = (index, direction) => {
    if ((direction === -1 && index === 0) || (direction === 1 && index === venues.length - 1)) return;
    const newVenues = [...venues];
    const temp = newVenues[index];
    newVenues[index] = newVenues[index + direction];
    newVenues[index + direction] = temp;
    setVenues(newVenues);
  };

  const deleteVenue = (id) => {
    if(window.confirm("Are you sure you want to delete this venue?")) {
      setVenues(venues.filter(v => v.id !== id));
    }
  };

  const startEdit = (venue) => {
    setEditingId(venue.id);
    setEditForm({ ...venue });
  };

  const saveEdit = () => {
    setVenues(venues.map(v => v.id === editingId ? editForm : v));
    setEditingId(null);
    setEditForm(null);
  };

  const addNew = () => {
    const newId = Math.max(...venues.map(v => v.id), 0) + 1;
    const newVenue = { id: newId, name: "New Venue", capacity: "100", description: "", image: "" };
    setVenues([...venues, newVenue]);
    startEdit(newVenue);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 max-w-5xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-[#1A0F05]">Manage Venues</h2>
        <div className="space-x-3">
          <button onClick={addNew} className="border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-white px-4 py-2 rounded-md transition-colors">
            <Plus size={18} className="inline mr-1"/> Add Venue
          </button>
          <button onClick={handleSave} className="bg-[#C9A84C] hover:bg-[#B09240] text-white px-4 py-2 rounded-md transition-colors">
            Save Changes
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {venues.map((venue, idx) => (
          <div key={venue.id} className="border border-gray-200 p-4 rounded-md flex flex-col md:flex-row items-center gap-4">
            <div className="flex-shrink-0 w-32 h-20 bg-gray-100 rounded overflow-hidden">
              {venue.image ? <img src={venue.image} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No Image</div>}
            </div>
            
            {editingId === venue.id ? (
              <div className="flex-1 space-y-3 w-full">
                <input type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} className="w-full p-2 border rounded" placeholder="Venue Name" />
                <input type="text" value={editForm.capacity} onChange={e => setEditForm({...editForm, capacity: e.target.value})} className="w-full p-2 border rounded" placeholder="Capacity (e.g., 500)" />
                <textarea value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} className="w-full p-2 border rounded" placeholder="Description"></textarea>
                <input type="text" value={editForm.image} onChange={e => setEditForm({...editForm, image: e.target.value})} className="w-full p-2 border rounded" placeholder="Image URL" />
                <button onClick={saveEdit} className="bg-green-600 text-white px-3 py-1 rounded text-sm">Save</button>
              </div>
            ) : (
              <div className="flex-1">
                <h3 className="font-bold text-lg">{venue.name}</h3>
                <p className="text-sm text-gray-500 mb-1">Capacity: {venue.capacity}</p>
                <p className="text-sm text-gray-600 truncate max-w-md">{venue.description}</p>
              </div>
            )}

            {!editingId && (
              <div className="flex items-center space-x-2 flex-shrink-0">
                <button onClick={() => moveVenue(idx, -1)} className="p-2 text-gray-400 hover:text-gray-800 disabled:opacity-30" disabled={idx === 0}><ArrowUp size={18}/></button>
                <button onClick={() => moveVenue(idx, 1)} className="p-2 text-gray-400 hover:text-gray-800 disabled:opacity-30" disabled={idx === venues.length - 1}><ArrowDown size={18}/></button>
                <button onClick={() => startEdit(venue)} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit2 size={18}/></button>
                <button onClick={() => deleteVenue(venue.id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 size={18}/></button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
