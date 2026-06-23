//LearnASL.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LearnASL = () => {
  // State to store user input for sign name
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate(); // Used to navigate

   // Handle form submission
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== '') {
      // Navigate to result page with encoded query
      navigate(`/result/${encodeURIComponent(searchQuery.trim().toLowerCase())}`);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-[#1F3264]">
      {/* Header */}
      <header className="bg-[#1F3264] text-white flex items-center px-8 py-4 shadow-md w-full">
        <button onClick={() => navigate('/')} className="mr-4 text-2xl">
          ←
        </button>
        <h1 className="text-xl font-bold">Learn ASL</h1>
      </header>

      {/* Main Content */}
      <section
        className="relative bg-cover bg-center h-[500px]"
        style={{ backgroundImage: `url('/search.png')` }}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full">
          <h2 className="text-3xl font-bold text-white mb-4">Search for a sign</h2>
          <form onSubmit={handleSearchSubmit} className="w-1/3">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Enter a sign name"
              className="px-4 py-2 rounded-md border-2 border-[#1F3264] w-full"
            />
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1F3264] text-white px-8 py-6 flex justify-between items-center w-full mt-auto">
        <img src="/logo.png" alt="Logo" className="h-24" />
        <div className="flex flex-col items-end space-y-2">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Instagram
          </a>
          <a
            href="https://www.whatsapp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            WhatsApp
          </a>
          <a href="mailto:example@example.com" className="hover:underline">
            Gmail
          </a>
        </div>
      </footer>
    </div>
  );
};

export default LearnASL;
