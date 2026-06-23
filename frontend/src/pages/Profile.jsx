//Profile.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  // State to hold the user's username and email
  const [userData, setUserData] = useState({
    username: '',
    email: '',
  });

   // Retrieve token for authentication from localStorage
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

   // Function to fetch user data using the stored token
  const fetchUserData = async () => {
    try {
      const response = await axios.get('http://localhost:3000/auth/home', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // If response is successful, update the userData state
      if (response.status === 201) {
        const user = response.data.user;
        setUserData({
          username: user.username,
          email: user.email,
        });
      } else {
        console.log('Failed to fetch user data');
      }
    } catch (err) {
      console.log('Error fetching user data:', err);
    }
  };

  useEffect(() => {
    if (token) {
      fetchUserData();
    } else {
      console.log('No token found. User not logged in');
    }
  }, [token]);

  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-[#1F3264]">
      <header className="bg-[#1F3264] text-white flex justify-between items-center px-8 py-4 shadow-md w-full">
        {/* Back Logo */}
        <div
          onClick={() => navigate('/')}
          className="cursor-pointer flex items-center space-x-2"
        >
          <span className="text-2xl font-bold">←</span>
          <span className="hidden md:inline text-sm">Home</span>
        </div>

        <h1 className="text-xl font-bold">Profile</h1>

        {/* Spacer to balance header layout */}
        <div className="w-12" />
      </header>

      <section className="w-full flex justify-center mt-8">
        <div className="profile-card w-full max-w-3xl p-8 bg-white shadow-md rounded-md">
          <div className="profile-image flex justify-center mb-6">
            <img
              src="https://via.placeholder.com/100"
              alt="Profile"
              className="rounded-full"
            />
          </div>

          <div>
            <p>
              <strong>Username:</strong> {userData.username}
            </p>
            <p>
              <strong>Email:</strong> {userData.email}
            </p>
             {/* Button to navigate to profile edit page */}
            <button
              onClick={() => navigate('/update-profile')}
              className="mt-6 w-full py-2 px-4 bg-[#1F3264] text-white rounded-md hover:bg-[#163052]"
            >
              Edit
            </button>
          </div>
        </div>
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

export default Profile;
