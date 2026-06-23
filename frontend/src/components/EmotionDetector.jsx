import React, { useRef, useState, useEffect } from "react";

function EmotionDetector() {
  const videoRef = useRef(null); //Access webcam
  const [emotion, setEmotion] = useState("..."); //Save detection result
  const [processedImage, setProcessedImage] = useState(null); //Save detection result frame from backend
  const [loading, setLoading] = useState(false); 


  useEffect(() => {
    const enableCamera = async () => {
      try {
        setLoading(true);

        //Ask permission for webcam
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        setLoading(false);
      } catch (error) {
        console.error("Gagal akses kamera", err);
        setLoading(false);
      }
    }

    enableCamera();
    
    //Detect emotion evry 1 second
    const interval = setInterval(() => detectEmotion(), 1000);
     return () => clearInterval(interval);
  }, []);



  const detectEmotion = async () => {
    const video = videoRef.current;
    if (!video) return;

    //Take frame from video as image
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataURL = canvas.toDataURL("image/jpeg");
    const base64 = dataURL.split(",")[1]; 

    try {
      //Send image to backend flask for prediction
      const res = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64 }),
      });

      const data = await res.json();
      //show the result
       if (data.predictions && data.predictions.length > 0) {
        setEmotion(data.predictions[0].emotion);
      } else {
        setEmotion("Tidak terdeteksi");
      }

      if (data.image) {
        setProcessedImage(`data:image/jpeg;base64,${data.image}`);
      }
    } catch (err) {
      console.error("Gagal deteksi emosi", err);
    }
  };

  return (
  <div className="flex flex-col items-center justify-start min-h-screen pt-10 text-center bg-white text-[#1F3264]">
    <h1 className="text-2xl font-bold mb-4">Emotion Detection</h1>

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
        className="hidden"
      />
    )}
        
        {processedImage && (
        <div>
          <img
            src={processedImage}
            alt="Hasil Deteksi Emosi"
            className="rounded-lg shadow"
            width="640"
          />
        </div>
      )}
      </div>
    </div>

    <h2 className="text-lg mb-2 font-semibold">Hasil Deteksi</h2>
    <p className="text-lg font-semibold">
      <span className="font-bold">Emosi:</span> {emotion}
    </p>


  </div>
);
}

export default EmotionDetector;

