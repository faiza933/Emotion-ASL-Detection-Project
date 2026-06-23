import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ResultPage = () => {
  const { word } = useParams(); // Get the 'word' parameter from the URL
  const [signData, setSignData] = useState(null); // Store sign data from the API

  useEffect(() => {
    // Fetch sign data from backend when component mounts or 'word' changes
    const fetchSign = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/asl-sign/${word}`);
        setSignData(res.data);
      } catch (err) {
        console.error('Error fetching sign:', err);
      }
    };

    fetchSign();
  }, [word]);

  // Helper function to convert various YouTube URL formats into embeddable format
  const getEmbedUrl = (url) => {
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1].split('?')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    if (url.includes('watch?v=')) {
      const id = url.split('watch?v=')[1].split('&')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    return url;
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-[#1F3264]">
      {/* Header */}
      <header className="bg-[#1F3264] text-white flex justify-start items-center px-8 py-4 shadow-md w-full">
        <h1 className="text-xl font-bold">ASL Result</h1>
      </header>

      {/* Content */}
      <div className="p-8 flex flex-col items-center justify-center flex-grow">
        {signData ? (
          <>
            <h2 className="text-2xl font-bold mb-4">{signData.word}</h2>
            <div className="w-full max-w-2xl h-[400px] mb-6">
              <iframe
                src={getEmbedUrl(signData.youtube_url)}
                title={`ASL sign for ${signData.word}`}
                className="w-full h-full"
                frameBorder="0"
                allowFullScreen
              />
            </div>
            <p className="text-center max-w-xl">{signData.description}</p>
          </>
        ) : (
          <p>Loading sign...</p>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-[#1F3264] text-white px-8 py-6 flex justify-between items-center w-full mt-auto">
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

export default ResultPage;
