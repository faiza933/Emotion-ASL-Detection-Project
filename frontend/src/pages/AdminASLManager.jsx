//AdminASLManager.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminASLManager = () => {
  // Holds the list of ASL signs from the backend
  const [aslSigns, setAslSigns] = useState([]);
  // Form data state for adding or editing a sign
  const [form, setForm] = useState({ word: '', youtube_url: '', description: '' });
  // Flags and IDs for editing mode
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  // Fetch the ASL signs when the component mounts
  const fetchASLSigns = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/asl-signs');
      setAslSigns(response.data); // Save the response data into state
    } catch (error) {
      console.error('Error fetching ASL signs:', error);
    }
  };

  // Load ASL signs once on component mount
  useEffect(() => {
    fetchASLSigns();
  }, []);

  // Update form state on input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submit for both create and update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditing) {
        // If editing, send PUT request
        await axios.put(`http://localhost:3000/api/asl-signs/${editId}`, form);
      } else {
        // If adding new sign, send POST request
        await axios.post('http://localhost:3000/api/asl-signs', form);
      }
      setForm({ word: '', youtube_url: '', description: '' });
      setIsEditing(false);
      setEditId(null);
      fetchASLSigns();
    } catch (error) {
      console.error('Error saving ASL sign:', error);
    }
  };

  // Fill form for editing
  const handleEdit = (sign) => {
    setForm({ word: sign.word, youtube_url: sign.youtube_url, description: sign.description });
    setIsEditing(true);
    setEditId(sign.id);
  };

  // Delete a sign by ID
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/asl-signs/${id}`);
      fetchASLSigns();
    } catch (error) {
      console.error('Error deleting sign:', error);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-[#1F3264]">
      <header className="bg-[#1F3264] text-white flex justify-between items-center px-8 py-4 shadow-md">
        <img src="/logo.png" alt="Logo" className="h-24" />
        <nav className="flex items-center space-x-6">
          <span className="font-bold underline">ASL Signs</span>
        </nav>
      </header>

      <main className="p-8 flex-grow">
        <h2 className="text-2xl font-bold mb-4">{isEditing ? 'Edit Sign' : 'Add New Sign'}</h2>
        <form onSubmit={handleSubmit} className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input name="word" value={form.word} onChange={handleChange} placeholder="Word" required className="border px-4 py-2" />
          <input name="youtube_url" value={form.youtube_url} onChange={handleChange} placeholder="YouTube URL" required className="border px-4 py-2" />
          <input name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border px-4 py-2" />
          <button type="submit" className="col-span-1 md:col-span-3 bg-[#1F3264] text-white py-2 rounded hover:bg-[#162752]">
            {isEditing ? 'Update Sign' : 'Add Sign'}
          </button>
        </form>

        <h2 className="text-2xl font-bold mb-4">ASL Signs Table</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="py-2 px-4 border-b">ID</th>
                <th className="py-2 px-4 border-b">Word</th>
                <th className="py-2 px-4 border-b">Description</th>
                <th className="py-2 px-4 border-b">YouTube</th>
                <th className="py-2 px-4 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {aslSigns.map((sign) => (
                <tr key={sign.id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b">{sign.id}</td>
                  <td className="py-2 px-4 border-b">{sign.word}</td>
                  <td className="py-2 px-4 border-b">{sign.description}</td>
                  <td className="py-2 px-4 border-b">
                    <a href={sign.youtube_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">Link</a>
                  </td>
                  <td className="py-2 px-4 border-b space-x-2">
                    <button onClick={() => handleEdit(sign)} className="text-green-600 hover:underline">Edit</button>
                    <button onClick={() => handleDelete(sign.id)} className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <footer className="bg-[#1F3264] text-white px-8 py-6 flex justify-between items-center">
        <img src="/logo.png" alt="Logo" className="h-24" />
        <div className="flex flex-col items-end space-y-2">
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
          <a href="https://www.whatsapp.com" target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp</a>
          <a href="mailto:example@example.com" className="hover:underline">Gmail</a>
        </div>
      </footer>
    </div>
  );
};

export default AdminASLManager;
