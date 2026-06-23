//UserManagement.jsx
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const UserManagement = () => {
  const [users, setUsers] = useState([]); // Store all user data
  const navigate = useNavigate();

  // Fetch user list from backend
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token'); // Get JWT token
      const response = await axios.get('http://localhost:3000/auth/users', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status === 200) {
        setUsers(response.data.users); // Store users in state
      } else {
        navigate('/login'); // Redirect to login if unauthorized
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      navigate('/login');
    }
  };

  // Fetch users on initial component load
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-[#1F3264]">
      {/* Header */}
      <header className="bg-[#1F3264] text-white flex justify-between items-center px-8 py-4 shadow-md">
        <img src="/logo.png" alt="Logo" className="h-24" />
        <nav className="flex items-center space-x-6">
          <Link to="/learn-asl" className="hover:underline">ASL Signs</Link>
          <Link to="/user-management" className="hover:underline font-bold underline">Manage User</Link>
          <Link to="/profile">
            <img src="/user.png" alt="Profile" className="w-10 h-10 rounded-full" />
          </Link>
        </nav>
      </header>

      {/* Table Section  displaying user information*/}
      <main className="p-8 flex-grow">
        <h2 className="text-2xl font-bold mb-6">User Management</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="py-2 px-4 border-b">ID</th>
                <th className="py-2 px-4 border-b">Username</th>
                <th className="py-2 px-4 border-b">Email</th>
                <th className="py-2 px-4 border-b">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b">{user.id}</td>
                  <td className="py-2 px-4 border-b">{user.username}</td>
                  <td className="py-2 px-4 border-b">{user.email}</td>
                  <td className="py-2 px-4 border-b capitalize">{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Footer */}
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

export default UserManagement;
