import React, { useState, useEffect, useRef } from 'react';
import { X, Sparkles, DollarSign, Upload, Image as ImageIcon } from 'lucide-react';
import { suggestPrice } from '../../services/aiService';

const AddProductModal = ({ onClose, onSave, aiSuggestion }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Makanan',
    price: '',
    stock: '',
    image: null
  });

  const [priceAI, setPriceAI] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (aiSuggestion) {
      setFormData({
        name: aiSuggestion.name || '',
        category: aiSuggestion.category || 'Makanan',
        price: aiSuggestion.suggestedPrice || '',
        stock: '',
        image: aiSuggestion.image || null
      });
    }
  }, [aiSuggestion]);

  const handleGetPriceSuggestion = () => {
    if (formData.name && formData.category) {
      const suggestion = suggestPrice(formData.name, formData.category);
      setPriceAI(suggestion);
      setFormData({ ...formData, price: suggestion.suggestedPrice });
    }
  };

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
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setFormData({ ...formData, image: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      price: parseInt(formData.price),
      stock: parseInt(formData.stock)
    });
  };

  const categories = ['Makanan', 'Minuman', 'Snack', 'Kebersihan', 'Lainnya'];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">Tambah Produk Baru</h3>
              {aiSuggestion && (
                <div className="space-y-1">
                  <p className="text-blue-100 text-sm flex items-center gap-1">
                    <Sparkles className="h-4 w-4" />
                    Terdeteksi: {aiSuggestion.brand ? `${aiSuggestion.brand} - ` : ''}{aiSuggestion.name}
                  </p>
                  <p className="text-blue-200 text-xs">
                    Confidence: {Math.round(aiSuggestion.confidence * 100)}% • {aiSuggestion.matchDetails?.join(' • ')}
                  </p>
                  {aiSuggestion.needsManualInput && (
                    <p className="text-yellow-200 text-xs mt-1">
                      ⚠️ Produk tanpa kemasan - Mohon cek dan edit nama sesuai kebutuhan
                    </p>
                  )}
                </div>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Image Upload Section */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Foto Produk (Opsional)
            </label>
            
            {/* Image Preview */}
            {formData.image ? (
              <div className="relative">
                <img
                  src={formData.image}
                  alt="Product"
                  className="w-full h-48 object-cover rounded-xl"
                />
                {aiSuggestion && (
                  <div className="absolute top-2 left-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    AI Detected
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6">
                <div className="text-center">
                  <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600 mb-4">
                    Upload foto produk dari perangkat Anda
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    Pilih Gambar
                  </label>
                  <p className="text-xs text-gray-500 mt-2">
                    Format: JPG, PNG, GIF (Max 5MB)
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* AI Alternatives */}
          {aiSuggestion && aiSuggestion.alternatives && aiSuggestion.alternatives.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-2 mb-3">
                <Sparkles className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-amber-900">Produk Alternatif Terdeteksi</p>
                  <p className="text-xs text-amber-700 mt-1">AI mendeteksi beberapa kemungkinan produk. Pilih yang sesuai:</p>
                </div>
              </div>
              <div className="space-y-2">
                {aiSuggestion.alternatives.map((alt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setFormData({ 
                      ...formData, 
                      name: alt.name,
                      category: alt.category 
                    })}
                    className="w-full text-left p-3 bg-white border border-amber-200 rounded-lg hover:bg-amber-50 hover:border-amber-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {alt.brand ? `${alt.brand} - ` : ''}{alt.name}
                        </p>
                        <p className="text-xs text-gray-600">{alt.category}</p>
                      </div>
                      <span className="text-xs font-medium text-amber-600">
                        {Math.round(alt.confidence * 100)}%
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nama Produk *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Contoh: Mie Instan Indomie"
            />
            {aiSuggestion && aiSuggestion.variants && aiSuggestion.variants.length > 0 && (
              <p className="text-xs text-gray-500 mt-2">
                💡 Varian tersedia: {aiSuggestion.variants.join(', ')}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Kategori *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Price with AI Suggestion */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Harga (Rp) *
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0"
              />
              <button
                type="button"
                onClick={handleGetPriceSuggestion}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all flex items-center gap-2 whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4" />
                AI Suggest
              </button>
            </div>
            {priceAI && (
              <div className="mt-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-sm text-purple-900">
                  <strong>Saran AI:</strong> Rp {priceAI.suggestedPrice.toLocaleString()}
                  <br />
                  <span className="text-xs text-purple-700">
                    Range: Rp {priceAI.minPrice.toLocaleString()} - Rp {priceAI.maxPrice.toLocaleString()}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Stok Awal *
            </label>
            <input
              type="number"
              required
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              Simpan Produk
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;
