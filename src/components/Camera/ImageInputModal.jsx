import React, { useState, useRef } from 'react';
import { X, Camera, Upload, Image as ImageIcon } from 'lucide-react';
import CameraCapture from './CameraCapture';

const ImageInputModal = ({ onCapture, onClose }) => {
  const [mode, setMode] = useState('choose'); // 'choose', 'camera', 'upload'
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('File harus berupa gambar!');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Ukuran file maksimal 5MB!');
        return;
      }

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        onCapture(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  if (mode === 'camera') {
    return <CameraCapture onCapture={onCapture} onClose={onClose} />;
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4">
      <div className="bg-white rounded-xl sm:rounded-2xl w-full max-w-md">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 sm:p-6 rounded-t-xl sm:rounded-t-2xl">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-white">Tambah Foto Produk</h3>
              <p className="text-blue-100 text-xs sm:text-sm mt-1">Pilih metode input gambar</p>
            </div>
            <button
              onClick={onClose}
              className="text-white active:bg-white/20 p-2 rounded-lg transition-colors flex-shrink-0 touch-manipulation"
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </div>
        </div>

        {/* Options */}
        <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
          {/* Camera Option */}
          <button
            onClick={() => setMode('camera')}
            className="w-full p-4 sm:p-6 border-2 border-gray-200 rounded-xl active:border-blue-500 active:bg-blue-50 transition-all group touch-manipulation"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-blue-100 group-active:bg-blue-200 p-3 sm:p-4 rounded-xl transition-colors flex-shrink-0">
                <Camera className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              </div>
              <div className="text-left min-w-0">
                <h4 className="font-bold text-gray-900 text-base sm:text-lg">Ambil Foto</h4>
                <p className="text-xs sm:text-sm text-gray-600">Gunakan kamera untuk foto produk</p>
              </div>
            </div>
          </button>

          {/* Upload Option */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full p-4 sm:p-6 border-2 border-gray-200 rounded-xl active:border-purple-500 active:bg-purple-50 transition-all group touch-manipulation"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-purple-100 group-active:bg-purple-200 p-3 sm:p-4 rounded-xl transition-colors flex-shrink-0">
                <Upload className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600" />
              </div>
              <div className="text-left min-w-0">
                <h4 className="font-bold text-gray-900 text-base sm:text-lg">Upload Gambar</h4>
                <p className="text-xs sm:text-sm text-gray-600">Pilih dari galeri atau file</p>
              </div>
            </div>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />

          {/* Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-start gap-2">
              <ImageIcon className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="font-semibold mb-1">Tips Foto Produk:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Gunakan pencahayaan yang baik</li>
                  <li>• Background bersih dan rapi</li>
                  <li>• Fokus pada produk</li>
                  <li>• Format: JPG, PNG, GIF (Max 5MB)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageInputModal;
