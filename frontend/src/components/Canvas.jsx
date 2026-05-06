import React, { useRef, useState, useEffect, useImperativeHandle, forwardRef } from 'react';

const Canvas = forwardRef(({ onPredict }, ref) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Fill black background
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.lineWidth = 20; // Thicker line for better downscaling
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'white';
  }, []);

  useImperativeHandle(ref, () => ({
    clear() {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    },
    predict() {
      // Capture canvas and resize to 28x28
      const canvas = canvasRef.current;
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = 28;
      tempCanvas.height = 28;
      const tCtx = tempCanvas.getContext('2d');
      
      // Draw large canvas into 28x28 (this will inherently smooth and anti-alias)
      tCtx.drawImage(canvas, 0, 0, 28, 28);
      
      // Get image data
      const imageData = tCtx.getImageData(0, 0, 28, 28).data;
      
      // Convert RGBA to grayscale array of length 784
      // We take the red channel (since white stroke is 255,255,255)
      const grayscaleArray = [];
      for (let i = 0; i < imageData.length; i += 4) {
        grayscaleArray.push(imageData[i] / 255.0);
      }
      
      onPredict(grayscaleArray);
    }
  }));

  const getCoordinates = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    let clientX, clientY;

    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      offsetX: clientX - rect.left,
      offsetY: clientY - rect.top
    };
  };

  const startDrawing = (e) => {
    e.preventDefault();
    const { offsetX, offsetY } = getCoordinates(e);
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const { offsetX, offsetY } = getCoordinates(e);
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineTo(offsetX, offsetY);
    ctx.stroke();
  };

  const stopDrawing = (e) => {
    e.preventDefault();
    const ctx = canvasRef.current.getContext('2d');
    ctx.closePath();
    setIsDrawing(false);
  };

  return (
    <div className="p-2 bg-gray-800 rounded-2xl shadow-inner border border-gray-700 inline-block w-full max-w-[300px]">
      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        className="rounded-xl cursor-crosshair touch-none w-full h-auto aspect-square"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseOut={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
        onTouchCancel={stopDrawing}
      />
    </div>
  );
});

Canvas.displayName = 'Canvas';

export default Canvas;
