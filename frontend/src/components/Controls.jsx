import React, { useRef } from 'react';

const Controls = ({ onPredict, onClear, onUpload, loading, isCameraMode, toggleCameraMode }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col space-y-3 mt-4 w-full">
      {!isCameraMode && (
        <button 
          onClick={onPredict} 
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 border border-blue-500/20"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Predicting...
            </span>
          ) : 'Predict Digit'}
        </button>
      )}
      
      <div className="flex space-x-3 w-full">
        <button 
          onClick={toggleCameraMode}
          disabled={loading}
          className={`flex-1 font-semibold py-3 px-6 rounded-2xl transition-all border disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ${
            isCameraMode 
              ? 'bg-blue-600/20 text-blue-400 border-blue-500/50 hover:bg-blue-600/30 focus:ring-blue-500'
              : 'bg-gray-800 hover:bg-gray-700 text-gray-300 border-gray-700 hover:border-gray-600 focus:ring-gray-600'
          }`}
        >
          {isCameraMode ? 'Draw Digit' : 'Use Camera'}
        </button>

        {!isCameraMode && (
          <button 
            onClick={onClear}
            disabled={loading}
            className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold py-3 px-6 rounded-2xl transition-all border border-gray-700 hover:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-900"
          >
            Clear
          </button>
        )}
        
        <button 
          onClick={() => fileInputRef.current.click()}
          disabled={loading}
          title="Upload local image"
          className="bg-gray-800 hover:bg-gray-700 text-purple-400 font-semibold py-3 px-4 rounded-2xl transition-all border border-purple-900/30 hover:border-purple-500/50 hover:bg-purple-900/20 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2 focus:ring-offset-gray-900"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path>
          </svg>
        </button>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />
      </div>
    </div>
  );
};

export default Controls;
