import React, { useState } from 'react';
import { X, ShoppingCart, Plus, Minus } from 'lucide-react';

const AddSaleModal = ({ products, onClose, onSave }) => {
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === parseInt(selectedProduct));
  const total = product ? product.price * quantity : 0;
  const maxQuantity = product ? product.stock : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!product) {
      alert('Pilih produk terlebih dahulu');
      return;
    }

    if (quantity > maxQuantity) {
      alert(`Stok tidak cukup! Tersedia: ${maxQuantity} unit`);
      return;
    }

    onSave({
      productId: product.id,
      productName: product.name,
      quantity: parseInt(quantity),
      price: product.price,
      total: total
    });
  };

  const incrementQuantity = () => {
    if (quantity < maxQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">Tambah Penjualan</h3>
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
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {products.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Belum ada produk. Tambahkan produk terlebih dahulu.</p>
            </div>
          ) : (
            <>
              {/* Product Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Pilih Produk *
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => {
                    setSelectedProduct(e.target.value);
                    setQuantity(1);
                  }}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">-- Pilih Produk --</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} - Rp {p.price.toLocaleString()} (Stok: {p.stock})
                    </option>
                  ))}
                </select>
              </div>

              {/* Product Info */}
              {product && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-600">Harga Satuan</p>
                      <p className="font-bold text-gray-900">Rp {product.price.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Stok Tersedia</p>
                      <p className="font-bold text-gray-900">{product.stock} unit</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Jumlah *
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={decrementQuantity}
                    disabled={quantity <= 1}
                    className="bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed p-3 rounded-xl transition-colors"
                  >
                    <Minus className="h-5 w-5 text-gray-700" />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 1;
                      setQuantity(Math.min(Math.max(val, 1), maxQuantity));
                    }}
                    min="1"
                    max={maxQuantity}
                    required
                    className="flex-1 text-center px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 text-lg font-semibold"
                  />
                  <button
                    type="button"
                    onClick={incrementQuantity}
                    disabled={quantity >= maxQuantity}
                    className="bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed p-3 rounded-xl transition-colors"
                  >
                    <Plus className="h-5 w-5 text-gray-700" />
                  </button>
                </div>
                {product && quantity >= maxQuantity && (
                  <p className="text-xs text-red-600 mt-2">Stok maksimal tercapai</p>
                )}
              </div>

              {/* Total */}
              {product && (
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-6 text-white">
                  <p className="text-sm text-green-100 mb-1">Total Pembayaran</p>
                  <p className="text-3xl font-bold">Rp {total.toLocaleString()}</p>
                  <p className="text-sm text-green-100 mt-2">
                    {quantity} x Rp {product.price.toLocaleString()}
                  </p>
                </div>
              )}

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
                  disabled={!selectedProduct}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Simpan Penjualan
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default AddSaleModal;
