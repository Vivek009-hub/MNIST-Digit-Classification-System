import React, { useRef, useEffect, useState } from 'react';

const CameraCapture = ({ onCapture, isActive }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [error, setError] = useState('');

  const startCamera = async () => {
    try {
      if (streamRef.current) return;
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      streamRef.current = stream;
      setError('');
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Please allow camera access to use this feature.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => stopCamera();
  }, [isActive]);

  const capture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const base64Image = canvas.toDataURL('image/jpeg', 0.9);
    onCapture(base64Image);
  };

  if (!isActive) return null;

  return (
    <div className="flex flex-col items-center justify-center p-2 bg-gray-800 rounded-2xl shadow-inner border border-gray-700 w-full max-w-[300px]">
      {error ? (
        <div className="text-red-400 p-4 text-center text-sm font-medium">{error}</div>
      ) : (
        <div className="relative w-full aspect-square overflow-hidden rounded-xl bg-black shadow-lg">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover scale-x-[-1]"
          />
          {/* Viewfinder Target */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <div className="w-1/2 h-1/2 border-2 border-blue-500/50 border-dashed rounded-lg"></div>
          </div>
        </div>
      )}
      <button
        onClick={capture}
        className="mt-4 w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all"
      >
        📷 Take Photo
      </button>
    </div>
  );
};

export default CameraCapture;
