//Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [values, setValues] = useState({ email: '', password: '' });
  // Hook from React Router to navigate
  const navigate = useNavigate();

  const handleChanges = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  // Handles form submission and login logic
  const handleSumbit = async (e) => {
    e.preventDefault();
    try {
      // Send POST request to backend login route
      const response = await axios.post('http://localhost:3000/auth/login', values);
      if (response.status === 201) {
        localStorage.setItem('token', response.data.token);

        // If login is successful, store token and redirect based on user role
        if (response.data.role === 'admin') {
          navigate('/home-admin'); // Redirect admin to admin home page
        } else {
          navigate('/'); // Redirect normal user to the user home page
        }
      }
    } catch (err) {
      // Log error if request fails
      console.log(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="shadow-lg px-8 py-5 border w-72">
        <h2 className="text-lg font-bold mb-4">Login</h2>
        <form onSubmit={handleSumbit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700">Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              className="w-full px-3 py-2 border"
              name="email"
              onChange={handleChanges}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full px-3 py-2 border"
              name="password"
              onChange={handleChanges}
            />
          </div>
          <button className="w-full bg-[#1F3264] hover:bg-[#162752] text-white py-2 rounded">Submit</button>
        </form>
        <div className="text-center">
          {/* Navigation link to registration page for new user*/}
          <span>Don't Have Account?</span>{' '}
          <Link to="/register" className="text-blue-500">Signup</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
