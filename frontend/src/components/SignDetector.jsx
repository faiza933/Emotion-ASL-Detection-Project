//SignDetector.jsx
import React, { useRef, useState, useEffect } from "react";

function SignDetector() {
  const videoRef = useRef(null); // Ref to access webcam video element
  const [sign, setSign] = useState("..."); // State to display detected sign
  const [processedImage, setProcessedImage] = useState(null); // State to hold server-processed image (with bounding box)
  const [loading, setLoading] = useState(false);  // State to show loading message while camera activates

  useEffect(() => {
    const enableCamera = async () => {
      try {
        setLoading(true);
        const stream = await navigator.mediaDevices.getUserMedia({ video: true }); // Ask browser for webcam permission
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setLoading(false);
      } catch (error) {
        console.error("Gagal akses kamera", error);
        setLoading(false);
      }
    };

    enableCamera();

    // Automatically detect sign every 1 second
    const interval = setInterval(() => detectSign(), 1000);
    return () => clearInterval(interval);
  }, []);

  const detectSign = async () => {
    const video = videoRef.current;
    if (!video) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataURL = canvas.toDataURL("image/jpeg");
    const base64 = dataURL.split(",")[1];

    try {
      // Send image to Flask backend
      const res = await fetch("http://localhost:5000/predict-sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64 }),
      });

      const data = await res.json();

      // Update sign label if prediction exists
      if (data.predictions && data.predictions.length > 0) {
        setSign(data.predictions[0].sign);
      } else {
        setSign("Tidak terdeteksi");
      }

      if (data.image) {
        setProcessedImage(`data:image/jpeg;base64,${data.image}`);
      }
    } catch (err) {
      console.error("Gagal deteksi gesture", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen pt-10 text-center bg-white text-[#1F3264]">
      <h1 className="text-2xl font-bold mb-4">Sign Language Detection</h1>

      <div className="mb-4">
        <div className="border rounded-lg overflow-hidden shadow-md">
          {loading ? (
            <div className="flex items-center justify-center w-[640px] h-[480px] bg-gray-100">
              <p className="text-lg font-semibold animate-pulse">Mengaktifkan kamera...</p>
            </div>
          ) : (
            <video
              ref={videoRef}
              autoPlay
              width="640"
              height="480"
              className="rounded-lg shadow"
            />
          )}

          {processedImage && (
            <div>
              <img
                src={processedImage}
                alt="Hasil Deteksi Gesture"
                className="rounded-lg shadow"
                width="640"
              />
            </div>
          )}
        </div>
      </div>

      <h2 className="text-lg mb-2 font-semibold">Hasil Deteksi</h2>
      <p className="text-lg font-semibold">
        <span className="font-bold">Gesture:</span> {sign}
      </p>
    </div>
  );
}

export default SignDetector;
