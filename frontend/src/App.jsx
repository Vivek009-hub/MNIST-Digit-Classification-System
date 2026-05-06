import { useState, useRef } from 'react';
import Canvas from './components/Canvas';
import Controls from './components/Controls';
import Result from './components/Result';
import CameraCapture from './components/CameraCapture';

function App() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isCameraMode, setIsCameraMode] = useState(false);
  
  const canvasRef = useRef(null);

  const handlePredict = async (imageData) => {
    setLoading(true);
    setError(null);
    setPrediction(null);
    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: imageData }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to get prediction');
      }
      
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      
      setPrediction(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (base64) => {
    setLoading(true);
    setError(null);
    setPrediction(null);
    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ upload: base64 }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to get prediction');
      }
      
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      
      setPrediction(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-950 font-sans text-white">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-10 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Left Column: Canvas and Title */}
        <div className="flex flex-col items-center justify-between space-y-6 z-10">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-3 tracking-tight">
              DigitAI
            </h1>
            <p className="text-gray-400 text-sm font-medium">Draw or capture a digit (0-9) to see the magic happen.</p>
          </div>
          
          <div className="w-full h-[300px] flex items-center justify-center">
            {isCameraMode ? (
              <CameraCapture onCapture={handleUpload} isActive={isCameraMode} />
            ) : (
              <Canvas ref={canvasRef} onPredict={handlePredict} />
            )}
          </div>
          
          {error && <div className="text-red-400 text-sm px-4 py-2 bg-red-900/30 border border-red-500/30 rounded-lg">{error}</div>}
        </div>

        {/* Right Column: Results & Controls */}
        <div className="flex flex-col justify-between h-full z-10 space-y-6">
            <Result prediction={prediction} loading={loading} />
            <Controls 
              onPredict={() => { if (!isCameraMode) canvasRef.current.predict(); }} 
              onClear={() => { if (!isCameraMode) canvasRef.current.clear(); }} 
              onUpload={handleUpload}
              loading={loading}
              isCameraMode={isCameraMode}
              toggleCameraMode={() => setIsCameraMode(!isCameraMode)}
            />
        </div>
        
      </div>
    </div>
  );
}

export default App;
