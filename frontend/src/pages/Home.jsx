//Home.jsx
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const navigate = useNavigate();

   // Function to fetch user data and check authentication
  const fetchUser = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3000/auth/home', {
        headers: {
          Authorization: `Bearer ${token}`, // Include token in header for protected route
        },
      });
      if (response.status !== 201) {
        navigate('/login'); // Redirect to login if not authenticated
      }
    } catch (err) {
      console.log(err);
      navigate('/login'); // Redirect to login on any error
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-[#1F3264]">
      {/* Header with navigation link to several features */}
      <header className="bg-[#1F3264] text-white flex justify-between items-center px-8 py-4 shadow-md">
        <img src="/logo.png" alt="Logo" className="h-24" />
        <nav className="flex items-center space-x-6">
          <Link to="/asl-translator" className="hover:underline">ASL Translator</Link>
          <Link to="/learn-asl" className="hover:underline">Learn ASL</Link>
          <Link to="/emotion-detector" className="hover:underline">Emotion</Link>
          <Link to="/profile">
            <img src="/user.png" alt="Profile" className="w-10 h-10 rounded-full" />
          </Link>
        </nav>
      </header>

      {/* Section 1 Redirect to ASL Translatore*/}
      <section
        className="relative bg-cover bg-center h-[500px] flex items-center justify-end text-white px-8"
        style={{ backgroundImage: `url('/container1.png')` }}
      >
        <div className="max-w-md text-right mr-10">
          <h1 className="text-4xl font-bold mb-4">Sign</h1>
          <p className="mb-4">
            Translate sign language in real time using your webcam. Explore how technology can help bridge communication gaps for the Deaf and Hard-of-Hearing communities.
          </p>
          <Link to="/asl-translator">
            <button className="bg-[#1F3264] hover:bg-[#163052] px-6 py-2 rounded-full">Try ASL Translator</button>
          </Link>
        </div>
      </section>

      {/* Section 2  Redirect to Learn ASL*/}
      <section
        className="relative bg-cover bg-center h-[500px] flex items-center justify-end px-8"
        style={{ backgroundImage: `url('/container2.png')` }}
      >
        <div className="max-w-md text-right text-[#1F3264] mr-40">
          <h1 className="text-4xl font-bold mb-4">Wanna learn ASL?</h1>
          <p className="mb-4">
            Start building your American Sign Language vocabulary with helpful videos and descriptions. Perfect for beginners and language enthusiasts.
          </p>
          <Link to="/learn-asl">
            <button className="bg-[#1F3264] hover:bg-[#163052] text-white px-6 py-2 rounded-full">Learn ASL Vocabulary</button>
          </Link>
        </div>
      </section>

      {/* Section 3 */}
      <section className="bg-cover bg-center py-10 px-8" style={{ backgroundImage: `url('/container3.png')` }}>
        <h1 className="text-white text-3xl mb-8">Enjoy Our Features</h1>
        <div className="flex flex-wrap gap-6 justify-start">
          {/* Card 1 Redirect to ASL Translator */}
          <div className="bg-white shadow-lg rounded-lg w-80 overflow-hidden">
            <img src="/sign.png" alt="ASL Translator" className="h-52 w-full object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-bold text-[#1F3264] mb-2">ASL Translator</h2>
              <p className="text-sm text-gray-700 mb-4">
                Use your camera to detect and interpret sign language gestures instantly. Enhance real-time communication through vision-based AI.
              </p>
              <Link to="/asl-translator">
                <button className="bg-[#1F3264] hover:bg-[#163052] text-white px-4 py-2 rounded-full uppercase text-sm">Learn More</button>
              </Link>
            </div>
          </div>
          {/* Card 2 Redirect to Learn ASL*/}
          <div className="bg-white shadow-lg rounded-lg w-80 overflow-hidden">
            <img src="/learn.png" alt="Learn ASL" className="h-52 w-full object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-bold text-[#1F3264] mb-2">Learn ASL</h2>
              <p className="text-sm text-gray-700 mb-4">
                Browse and learn common ASL vocabulary with visual demonstrations and text explanations. Improve your fluency and confidence.
              </p>
              <Link to="/learn-asl">
                <button className="bg-[#1F3264] hover:bg-[#163052] text-white px-4 py-2 rounded-full uppercase text-sm">Learn More</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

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

export default Home;
