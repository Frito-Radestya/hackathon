import React, { useRef, useState, useEffect } from 'react';
import { Camera, X, Check, RotateCw, Zap } from 'lucide-react';

const CameraCapture = ({ onCapture, onClose }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [facingMode, setFacingMode] = useState('environment'); // 'user' or 'environment'
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [facingMode]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Tidak dapat mengakses kamera. Pastikan Anda memberikan izin kamera.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    setCapturedImage(imageData);
  };

  const handleConfirm = async () => {
    if (!capturedImage) return;
    
    setIsProcessing(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onCapture(capturedImage);
    setIsProcessing(false);
    stopCamera();
    onClose();
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  const switchCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
    setCapturedImage(null);
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex items-center justify-between">
        <h3 className="text-white font-semibold text-lg">Ambil Foto Produk</h3>
        <button
          onClick={() => {
            stopCamera();
            onClose();
          }}
          className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Camera View */}
      <div className="flex-1 relative overflow-hidden bg-black">
        {!capturedImage ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            
            {/* Camera Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="border-4 border-white/50 rounded-2xl w-4/5 h-3/5 relative">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-2xl"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-2xl"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-2xl"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-2xl"></div>
              </div>
            </div>

            {/* Hint Text */}
            <div className="absolute bottom-32 left-0 right-0 text-center">
              <div className="bg-black/50 backdrop-blur-sm text-white px-6 py-3 rounded-full inline-block">
                <p className="text-sm">Posisikan produk di dalam frame</p>
              </div>
            </div>
          </>
        ) : (
          <img
            src={capturedImage}
            alt="Captured"
            className="w-full h-full object-cover"
          />
        )}

        {isProcessing && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
              <p className="text-white font-medium">Memproses dengan AI...</p>
            </div>
          </div>
        )}
      </div>

      {/* Canvas for capture (hidden) */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Controls */}
      <div className="bg-gray-900 p-6">
        {!capturedImage ? (
          <div className="flex items-center justify-between max-w-md mx-auto">
            {/* Switch Camera */}
            <button
              onClick={switchCamera}
              className="bg-gray-800 hover:bg-gray-700 text-white p-4 rounded-full transition-colors"
            >
              <RotateCw className="h-6 w-6" />
            </button>

            {/* Capture Button */}
            <button
              onClick={capturePhoto}
              className="bg-white hover:bg-gray-100 p-6 rounded-full transition-all transform hover:scale-105 shadow-lg"
            >
              <Camera className="h-8 w-8 text-gray-900" />
            </button>

            {/* AI Hint */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full">
              <Zap className="h-6 w-6 text-white" />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-4 max-w-md mx-auto">
            {/* Retake */}
            <button
              onClick={handleRetake}
              className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <X className="h-5 w-5" />
              Ulangi
            </button>

            {/* Confirm */}
            <button
              onClick={handleConfirm}
              disabled={isProcessing}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Check className="h-5 w-5" />
              Gunakan
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CameraCapture;
