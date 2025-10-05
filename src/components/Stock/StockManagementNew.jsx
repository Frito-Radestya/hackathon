import React, { useState } from 'react';
import { Package, AlertTriangle, TrendingUp, TrendingDown, Plus, Minus, Sparkles, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getStockRecommendations, predictDemand } from '../../services/aiService';

const StockManagement = () => {
  const { products, updateProduct, sales } = useApp();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [restockAmount, setRestockAmount] = useState('');
  const [showRestockModal, setShowRestockModal] = useState(false);

  // Calculate stock statistics
  const lowStockProducts = products.filter(p => p.stock < 10);
  const criticalStockProducts = products.filter(p => p.stock < 5);
  const totalStockValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  const totalItems = products.reduce((sum, p) => sum + p.stock, 0);

  // Get AI recommendations
  const stockRecommendations = getStockRecommendations(products, sales);

  const getStockStatus = (stock) => {
    if (stock === 0) return { color: 'bg-gray-100 text-gray-800 border-gray-200', text: 'Habis', icon: '⚫' };
    if (stock < 5) return { color: 'bg-red-100 text-red-800 border-red-200', text: 'Kritis', icon: '🔴' };
    if (stock < 10) return { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', text: 'Rendah', icon: '🟡' };
    if (stock < 20) return { color: 'bg-blue-100 text-blue-800 border-blue-200', text: 'Normal', icon: '🔵' };
    return { color: 'bg-green-100 text-green-800 border-green-200', text: 'Baik', icon: '🟢' };
  };

  const handleRestock = (product) => {
    setSelectedProduct(product);
    setRestockAmount('');
    setShowRestockModal(true);
  };

  const handleSaveRestock = () => {
    if (selectedProduct && restockAmount) {
      const newStock = selectedProduct.stock + parseInt(restockAmount);
      updateProduct(selectedProduct.id, { stock: newStock });
      setShowRestockModal(false);
      setSelectedProduct(null);
      setRestockAmount('');
    }
  };

  const handleAdjustStock = (product, amount) => {
    const newStock = Math.max(0, product.stock + amount);
    updateProduct(product.id, { stock: newStock });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
            <Package className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold">Manajemen Stok Cerdas</h2>
        </div>
        <p className="text-purple-100">Kelola stok dengan prediksi AI</p>
      </div>

      {/* Stock Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Total Produk</h3>
            <div className="bg-blue-100 p-2 rounded-lg">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">{products.length}</p>
          <p className="text-sm text-gray-600 mt-1">{totalItems} unit total</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Nilai Stok</h3>
            <div className="bg-green-100 p-2 rounded-lg">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">Rp {totalStockValue.toLocaleString()}</p>
          <p className="text-sm text-gray-600 mt-1">Total aset inventory</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Stok Rendah</h3>
            <div className="bg-yellow-100 p-2 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">{lowStockProducts.length}</p>
          <p className="text-sm text-gray-600 mt-1">Perlu perhatian</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Stok Kritis</h3>
            <div className="bg-red-100 p-2 rounded-lg">
              <TrendingDown className="h-5 w-5 text-red-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">{criticalStockProducts.length}</p>
          <p className="text-sm text-gray-600 mt-1">Segera restok!</p>
        </div>
      </div>

      {/* AI Stock Recommendations */}
      {stockRecommendations.length > 0 && (
        <div className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-6 w-6 text-orange-600" />
            <h3 className="text-lg font-bold text-gray-900">Rekomendasi Stok AI</h3>
          </div>
          <div className="space-y-3">
            {stockRecommendations.map((rec, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-orange-200">
                <div className="flex items-start gap-3">
                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                    rec.priority === 'high' ? 'bg-red-100 text-red-800' :
                    rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {rec.priority.toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{rec.message}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      <strong>Aksi:</strong> {rec.action}
                    </p>
                    {rec.suggestedQuantity && (
                      <p className="text-sm text-orange-700 mt-1">
                        💡 Saran: Restok {rec.suggestedQuantity} unit
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stock List */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">Daftar Stok Produk</h3>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Belum ada produk</h3>
            <p className="text-gray-600">Tambahkan produk terlebih dahulu di halaman Katalog</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Produk
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Kategori
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stok
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nilai
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products.map((product) => {
                  const status = getStockStatus(product.stock);
                  const demand = predictDemand(product, sales);
                  
                  return (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {product.image && (
                            <img src={product.image} alt={product.name} className="h-10 w-10 rounded-lg object-cover mr-3" />
                          )}
                          <div>
                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                            {demand.predictedDemand > 0 && (
                              <div className="text-xs text-gray-500">
                                📊 Prediksi: {demand.predictedDemand} unit/minggu
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleAdjustStock(product, -1)}
                            disabled={product.stock === 0}
                            className="bg-gray-200 hover:bg-gray-300 disabled:opacity-50 p-1 rounded transition-colors"
                          >
                            <Minus className="h-4 w-4 text-gray-700" />
                          </button>
                          <span className="text-lg font-bold text-gray-900 min-w-[3rem] text-center">
                            {product.stock}
                          </span>
                          <button
                            onClick={() => handleAdjustStock(product, 1)}
                            className="bg-gray-200 hover:bg-gray-300 p-1 rounded transition-colors"
                          >
                            <Plus className="h-4 w-4 text-gray-700" />
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${status.color}`}>
                          {status.icon} {status.text}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        Rp {(product.price * product.stock).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => handleRestock(product)}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all flex items-center gap-2"
                        >
                          <RefreshCw className="h-4 w-4" />
                          Restok
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Restock Modal */}
      {showRestockModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-t-2xl text-white">
              <h3 className="text-xl font-bold">Restok Produk</h3>
              <p className="text-blue-100 text-sm mt-1">{selectedProduct.name}</p>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-600">Stok Saat Ini</p>
                    <p className="font-bold text-gray-900 text-2xl">{selectedProduct.stock}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Harga Satuan</p>
                    <p className="font-bold text-gray-900">Rp {selectedProduct.price.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Jumlah Restok *
                </label>
                <input
                  type="number"
                  value={restockAmount}
                  onChange={(e) => setRestockAmount(e.target.value)}
                  min="1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-semibold text-center"
                  placeholder="0"
                  autoFocus
                />
              </div>

              {restockAmount && (
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-4 text-white">
                  <p className="text-sm text-green-100 mb-1">Stok Setelah Restok</p>
                  <p className="text-3xl font-bold">{selectedProduct.stock + parseInt(restockAmount || 0)} unit</p>
                  <p className="text-sm text-green-100 mt-2">
                    Nilai: Rp {((selectedProduct.stock + parseInt(restockAmount || 0)) * selectedProduct.price).toLocaleString()}
                  </p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowRestockModal(false);
                    setSelectedProduct(null);
                    setRestockAmount('');
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={handleSaveRestock}
                  disabled={!restockAmount || parseInt(restockAmount) <= 0}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <RefreshCw className="h-5 w-5" />
                  Simpan Restok
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockManagement;
