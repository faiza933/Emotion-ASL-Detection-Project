//UpdateProfile.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UpdateProfile = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // Form state for username and email
  const [formData, setFormData] = useState({
    username: '',
    email: '',
  });

  useEffect(() => {
    if (!token) {
      alert('You must be logged in to update profile');
      navigate('/login');
      return;
    }

    // Fetch current user data
    axios
      .get('http://localhost:3000/auth/home', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const { username, email } = res.data.user;
        setFormData({ username, email }); // Set form with current values
      })
      .catch((err) => {
        console.error('Error fetching user data:', err);
        alert('Failed to load user data');
      });
  }, [token, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

   // Handle form submission for updating profile
  const handleSubmit = (e) => {
    e.preventDefault();

    // Fetch current user data
    axios
      .put('http://localhost:3000/auth/update', formData, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (res.status === 200 || res.status === 204) {
          alert('Profile updated successfully!');
          navigate('/profile'); // Redirect to profile page
        } else {
          alert('Failed to update profile');
        }
      })
      .catch((err) => {
        console.error('Update error:', err);
        alert('Something went wrong during update');
      });
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-[#1F3264]">
      <header className="bg-[#1F3264] text-white flex justify-start items-center px-8 py-4 shadow-md w-full">
        <h1 className="text-xl font-bold">Update Profile</h1>
      </header>

      <section className="w-full flex justify-center mt-8">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-3xl p-8 bg-white shadow-md rounded-md"
        >
          <div className="mb-4">
            <label className="block font-medium mb-2">New Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block font-medium mb-2">New Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-[#1F3264] text-white rounded-md hover:bg-[#163052]"
          >
            Update Profile
          </button>
        </form>
      </section>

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

export default UpdateProfile;
