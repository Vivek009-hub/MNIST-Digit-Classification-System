import React from 'react';

const Result = ({ prediction, loading }) => {
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-[350px] bg-gray-800/20 rounded-3xl border border-gray-700/50 w-full animate-pulse transition-all">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-6 text-gray-400 font-medium tracking-wide">AI is analyzing...</p>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="flex flex-col justify-center items-center h-[350px] bg-gray-800/10 rounded-3xl border border-gray-800 border-dashed w-full transition-all">
        <div className="text-gray-700 text-8xl mb-4 font-black bg-clip-text">?</div>
        <p className="text-gray-500 font-medium tracking-wide">Awaiting prediction</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-gray-800/50 backdrop-blur-sm rounded-3xl border border-gray-700 w-full overflow-hidden shadow-xl transition-all h-[350px]">
      <div className="flex-1 p-6 flex flex-col items-center justify-center border-b border-gray-700/50 relative overflow-hidden">
        {/* Background decorative element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-500/10 blur-[50px] rounded-full pointer-events-none"></div>
        
        <span className="text-xs text-blue-400 uppercase tracking-widest font-bold mb-2">Primary Prediction</span>
        <div className="text-9xl font-black text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] leading-none mb-4 z-10">
          {prediction.digit}
        </div>
        <div className="mt-2 text-emerald-400 text-sm font-bold bg-emerald-400/10 px-4 py-1.5 rounded-full border border-emerald-400/20 z-10">
          {prediction.confidence.toFixed(2)}% Confidence
        </div>
      </div>
      
      {prediction.top_3 && (
        <div className="p-5 bg-gray-900/50">
          <h4 className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-3 ml-1">Top Probabilities</h4>
          <div className="space-y-3">
            {prediction.top_3.map((pred, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-gray-300 font-bold text-base w-4">{pred.digit}</span>
                <div className="flex-1 mx-4 bg-gray-800 rounded-full h-2.5 overflow-hidden border border-gray-700/50">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${
                      i === 0 ? 'bg-gradient-to-r from-blue-500 to-blue-400' : 
                      i === 1 ? 'bg-gradient-to-r from-purple-500 to-purple-400' : 
                      'bg-gradient-to-r from-gray-500 to-gray-400'
                    }`} 
                    style={{ width: `${pred.confidence}%` }}
                  ></div>
                </div>
                <span className="text-gray-400 text-xs font-mono w-12 text-right">{pred.confidence.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Result;
