import React, { useState } from 'react';
import { X, ShoppingBag, Package, DollarSign, Truck, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const AddPurchaseModal = ({ products, onClose }) => {
  const { addPurchase } = useApp();
  const [formData, setFormData] = useState({
    productId: '',
    quantity: 1,
    unitCost: 0,
    supplier: '',
    notes: ''
  });

  const selectedProduct = products.find(p => p.id === parseInt(formData.productId));
  const totalCost = formData.quantity * formData.unitCost;
  const newStock = selectedProduct ? selectedProduct.stock + formData.quantity : 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.productId) {
      alert('Pilih produk terlebih dahulu');
      return;
    }

    if (!formData.supplier.trim()) {
      alert('Masukkan nama supplier');
      return;
    }

    if (formData.quantity <= 0) {
      alert('Jumlah harus lebih dari 0');
      return;
    }

    if (formData.unitCost <= 0) {
      alert('Harga beli harus lebih dari 0');
      return;
    }

    const purchaseData = {
      productId: parseInt(formData.productId),
      productName: selectedProduct.name,
      quantity: parseInt(formData.quantity),
      unitCost: parseFloat(formData.unitCost),
      totalCost: totalCost,
      supplier: formData.supplier.trim(),
      notes: formData.notes.trim()
    };

    addPurchase(purchaseData);
    onClose();
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 rounded-t-2xl sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">Tambah Pembelian Stok</h3>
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
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Package className="h-4 w-4" />
                  Pilih Produk *
                </label>
                <select
                  value={formData.productId}
                  onChange={(e) => handleChange('productId', e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">-- Pilih Produk --</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} (Stok saat ini: {p.stock} unit)
                    </option>
                  ))}
                </select>
              </div>

              {/* Product Info */}
              {selectedProduct && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-600">Harga Jual</p>
                      <p className="font-bold text-gray-900">Rp {selectedProduct.price.toLocaleString('id-ID')}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Stok Saat Ini</p>
                      <p className="font-bold text-gray-900">{selectedProduct.stock} unit</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Supplier */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Truck className="h-4 w-4" />
                  Nama Supplier/Distributor *
                </label>
                <input
                  type="text"
                  value={formData.supplier}
                  onChange={(e) => handleChange('supplier', e.target.value)}
                  placeholder="Contoh: PT Sumber Makmur, Toko Grosir Jaya"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Quantity and Unit Cost */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                    <Package className="h-4 w-4" />
                    Jumlah Beli *
                  </label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => handleChange('quantity', e.target.value)}
                    min="1"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                    <DollarSign className="h-4 w-4" />
                    Harga Beli per Unit *
                  </label>
                  <input
                    type="number"
                    value={formData.unitCost}
                    onChange={(e) => handleChange('unitCost', e.target.value)}
                    min="0"
                    step="100"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <FileText className="h-4 w-4" />
                  Catatan (Opsional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                  placeholder="Tambahkan catatan seperti nomor invoice, tanggal jatuh tempo, dll"
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              {/* Summary */}
              {selectedProduct && formData.quantity > 0 && formData.unitCost > 0 && (
                <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl p-6 text-white">
                  <h4 className="font-semibold mb-3">Ringkasan Pembelian</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-indigo-100">Total Biaya:</span>
                      <span className="font-bold text-lg">Rp {totalCost.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-indigo-100">Stok Setelah Pembelian:</span>
                      <span className="font-semibold">{selectedProduct.stock} → {newStock} unit</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-indigo-100">Margin per Unit:</span>
                      <span className="font-semibold">
                        Rp {(selectedProduct.price - formData.unitCost).toLocaleString('id-ID')}
                        {formData.unitCost > 0 && (
                          <span className="ml-1">
                            ({Math.round(((selectedProduct.price - formData.unitCost) / formData.unitCost) * 100)}%)
                          </span>
                        )}
                      </span>
                    </div>
                  </div>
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
                  disabled={!formData.productId || !formData.supplier}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="h-5 w-5" />
                  Simpan Pembelian
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default AddPurchaseModal;
