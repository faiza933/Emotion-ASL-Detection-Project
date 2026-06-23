import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const HomeAdmin = () => {
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3000/auth/home', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status !== 201) {
        navigate('/login');
      }
    } catch (err) {
      console.log(err);
      navigate('/login');
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-[#1F3264]">
      {/* Header */}
      <header className="bg-[#1F3264] text-white flex justify-between items-center px-8 py-4 shadow-md">
        <img src="/logo.png" alt="Logo" className="h-24" />
        <nav className="flex items-center space-x-6">
          {/* Navigate to ASL Admin Panel */}
          <Link to="/admin/asl-manager" className="hover:underline">ASL Signs</Link>

          {/* User Management Panel */}
          <Link to="/user-management" className="hover:underline font-semibold">Manage Users</Link>

          {/* Profile Icon */}
          <Link to="/profile">
            <img src="/user.png" alt="Profile" className="w-10 h-10 rounded-full border-2 border-white" />
          </Link>
        </nav>
      </header>

      {/* Main Hero Section */}
      <section
        className="relative bg-cover bg-center h-[500px] flex items-center justify-end text-white px-8"
        style={{ backgroundImage: `url('/container1.png')` }}
      >
        <div className="max-w-md text-right mr-10 p-6 ">
          <h1 className="text-4xl font-bold mb-4">Sign</h1>
          <p className="mb-4">
            Manage your American Sign Language content efficiently from here. Add, edit, and remove signs to keep your database up-to-date.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1F3264] text-white px-8 py-6 flex justify-between items-center mt-auto">
        <img src="/logo.png" alt="Logo" className="h-24" />
        <div className="flex flex-col items-end space-y-2">
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:underline">
            Instagram
          </a>
          <a href="https://www.whatsapp.com" target="_blank" rel="noopener noreferrer" className="hover:underline">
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

export default HomeAdmin;
