import React, { useState } from 'react';
import { Camera, Plus, Search, Edit, Trash2, Package, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { analyzeProductImage } from '../../services/aiService';
import ImageInputModal from '../Camera/ImageInputModal';
import AddProductModal from './AddProductModal';
import EditProductModal from './EditProductModal';

const ProductCatalog = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useApp();
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  const categories = ['all', 'Makanan', 'Minuman', 'Snack', 'Kebersihan', 'Lainnya'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCameraCapture = async (imageData) => {
    setShowCamera(false);
    setIsAnalyzing(true);
    
    try {
      // Analyze image with AI
      const result = await analyzeProductImage(imageData);
      
      if (result.success) {
        setAiSuggestion({
          ...result.product,
          image: imageData
        });
        setShowAddModal(true);
      } else {
        // AI rejected the image
        alert(
          `❌ ${result.error}\n\n` +
          `${result.message}\n\n` +
          `💡 ${result.suggestion || 'Silakan coba lagi dengan foto yang lebih jelas'}`
        );
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      alert('Gagal menganalisis gambar. Silakan coba lagi.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowEditModal(true);
  };

  const handleSaveEdit = (updatedProduct) => {
    updateProduct(updatedProduct.id, updatedProduct);
    setShowEditModal(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Yakin ingin menghapus produk ini?')) {
      deleteProduct(id);
    }
  };

  const handleAddProduct = (productData) => {
    addProduct(productData);
    setShowAddModal(false);
    setAiSuggestion(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Katalog Produk</h2>
          <p className="text-gray-600 text-sm mt-1">Kelola produk Anda dengan AI</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowCamera(true)}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
          >
            <Camera className="h-5 w-5" />
            <span className="hidden sm:inline">Scan dengan AI</span>
            <Sparkles className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setAiSuggestion(null);
              setShowAddModal(true);
            }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            <Plus className="h-5 w-5" />
            <span className="hidden sm:inline">Tambah Manual</span>
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Cari produk..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category === 'all' ? 'Semua Kategori' : category}
            </option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Belum ada produk</h3>
          <p className="text-gray-600 mb-4">Mulai tambahkan produk dengan kamera AI atau manual</p>
          <button
            onClick={() => setShowCamera(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl inline-flex items-center gap-2 hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            <Camera className="h-5 w-5" />
            Scan Produk dengan AI
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100">
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="text-gray-400 text-center">
                    <Package className="h-12 w-12 mx-auto mb-2" />
                    <p className="text-sm">No Image</p>
                  </div>
                )}
                {product.stock < 10 && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    Stok Rendah
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                <div className="space-y-1 text-sm text-gray-600 mb-3">
                  <p className="flex items-center justify-between">
                    <span>Kategori:</span>
                    <span className="font-medium">{product.category}</span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span>Harga:</span>
                    <span className="font-semibold text-blue-600">Rp {product.price.toLocaleString()}</span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span>Stok:</span>
                    <span className={`font-medium ${product.stock < 10 ? 'text-red-600' : 'text-green-600'}`}>
                      {product.stock} unit
                    </span>
                  </p>
                </div>
                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button 
                    onClick={() => handleEditProduct(product)}
                    className="flex-1 text-blue-600 hover:bg-blue-50 py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                  >
                    <Edit className="h-4 w-4" />
                    <span className="text-sm font-medium">Edit</span>
                  </button>
                  <button 
                    onClick={() => handleDeleteProduct(product.id)}
                    className="flex-1 text-red-600 hover:bg-red-50 py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="text-sm font-medium">Hapus</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Image Input Modal (Camera or Upload) */}
      {showCamera && (
        <ImageInputModal
          onCapture={handleCameraCapture}
          onClose={() => setShowCamera(false)}
        />
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <AddProductModal
          onClose={() => {
            setShowAddModal(false);
            setAiSuggestion(null);
          }}
          onSave={handleAddProduct}
          aiSuggestion={aiSuggestion}
        />
      )}

      {/* Edit Product Modal */}
      {showEditModal && editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => {
            setShowEditModal(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveEdit}
        />
      )}

      {/* Analyzing Overlay */}
      {isAnalyzing && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="text-center">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-purple-200 border-t-purple-600 mx-auto mb-4"></div>
              <Sparkles className="h-8 w-8 text-purple-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
            <p className="text-white font-semibold text-lg">Menganalisis dengan AI...</p>
            <p className="text-purple-200 text-sm mt-2">Mendeteksi produk dari gambar</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCatalog;
