import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Plus, 
  Package, 
  TrendingUp,
  Calendar,
  DollarSign,
  Truck,
  FileText,
  X,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import AddPurchaseModal from './AddPurchaseModal';

const PurchaseOrder = () => {
  const { purchases, products, getTodayPurchases, getTotalPurchaseValue } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterType, setFilterType] = useState('all'); // 'all', 'day', 'month', 'year'
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());

  // Filter purchases based on period
  const filteredPurchases = purchases.filter(purchase => {
    const purchaseDate = new Date(purchase.date);
    
    switch (filterType) {
      case 'day':
        const targetDate = new Date(selectedDate);
        return purchaseDate.toDateString() === targetDate.toDateString();
      case 'month':
        const [year, month] = selectedMonth.split('-');
        return purchaseDate.getFullYear() === parseInt(year) && 
               purchaseDate.getMonth() === parseInt(month) - 1;
      case 'year':
        return purchaseDate.getFullYear() === parseInt(selectedYear);
      default:
        return true;
    }
  });

  // Calculate statistics
  const todayPurchases = getTodayPurchases();
  const todayValue = todayPurchases.reduce((sum, p) => sum + p.totalCost, 0);
  const filteredValue = filteredPurchases.reduce((sum, p) => sum + p.totalCost, 0);
  const totalItems = filteredPurchases.reduce((sum, p) => sum + p.quantity, 0);
  const uniqueSuppliers = [...new Set(filteredPurchases.map(p => p.supplier))].length;

  const stats = [
    {
      name: 'Pembelian Hari Ini',
      value: todayPurchases.length,
      subtext: `Rp ${todayValue.toLocaleString('id-ID')}`,
      icon: ShoppingBag,
      color: 'blue'
    },
    {
      name: filterType === 'all' ? 'Total Pembelian' : 'Pembelian Periode',
      value: filteredPurchases.length,
      subtext: `${totalItems} unit`,
      icon: Package,
      color: 'green'
    },
    {
      name: filterType === 'all' ? 'Nilai Pembelian' : 'Nilai Periode',
      value: `Rp ${filteredValue.toLocaleString('id-ID')}`,
      subtext: filterType === 'all' ? 'Total investasi' : 'Total periode ini',
      icon: DollarSign,
      color: 'purple'
    },
    {
      name: 'Supplier Aktif',
      value: uniqueSuppliers,
      subtext: filterType === 'all' ? 'Semua distributor' : 'Periode ini',
      icon: Truck,
      color: 'orange'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl shadow-xl p-6 sm:p-8 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Pembelian Stok</h2>
              <p className="text-indigo-100 text-sm mt-1">Kelola pembelian dari distributor</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-white text-indigo-600 hover:bg-indigo-50 px-5 py-2.5 rounded-lg flex items-center gap-2 transition-all font-semibold shadow-lg"
          >
            <Plus className="h-5 w-5" />
            <span>Tambah Pembelian</span>
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={stat.name} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-500">{stat.name}</p>
              <div className={`p-2 rounded-lg ${getColorClasses(stat.color)}`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <p className="text-xs text-gray-600">{stat.subtext}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="h-5 w-5 text-gray-600" />
          <h3 className="text-lg font-bold text-gray-900">Filter Periode</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Filter Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Tipe Filter
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">Semua Pembelian</option>
              <option value="day">Per Hari</option>
              <option value="month">Per Bulan</option>
              <option value="year">Per Tahun</option>
            </select>
          </div>

          {/* Date Selector */}
          {filterType !== 'all' && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pilih Periode
              </label>
              {filterType === 'day' && (
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              )}
              {filterType === 'month' && (
                <input
                  type="month"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              )}
              {filterType === 'year' && (
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {[...Array(10)].map((_, i) => {
                    const year = new Date().getFullYear() - i;
                    return <option key={year} value={year}>{year}</option>;
                  })}
                </select>
              )}
            </div>
          )}
        </div>

        {filterType !== 'all' && (
          <div className="mt-4 p-3 bg-indigo-50 rounded-lg">
            <p className="text-sm text-indigo-900">
              <span className="font-semibold">Menampilkan: </span>
              {filterType === 'day' && new Date(selectedDate).toLocaleDateString('id-ID', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
              {filterType === 'month' && (() => {
                const [year, month] = selectedMonth.split('-');
                return new Date(year, month - 1).toLocaleDateString('id-ID', { 
                  year: 'numeric', 
                  month: 'long' 
                });
              })()}
              {filterType === 'year' && `Tahun ${selectedYear}`}
            </p>
          </div>
        )}
      </div>

      {/* Purchase History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900">Riwayat Pembelian</h3>
          <span className="text-sm text-gray-600">
            {filteredPurchases.length} transaksi
          </span>
        </div>

        {filteredPurchases.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <ShoppingBag className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-gray-600 font-medium">Belum ada pembelian</p>
            <p className="text-gray-500 text-sm mt-1">
              {filterType === 'all' 
                ? 'Klik "Tambah Pembelian" untuk mencatat pembelian stok'
                : 'Tidak ada pembelian untuk periode ini'}
            </p>
            {filterType === 'all' && (
              <button
                onClick={() => setShowAddModal(true)}
                className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors inline-flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Tambah Pembelian Pertama
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredPurchases.map((purchase) => {
              const product = products.find(p => p.id === purchase.productId);
              
              return (
                <div 
                  key={purchase.id} 
                  className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-lg flex items-center justify-center">
                          <Package className="h-6 w-6 text-indigo-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{purchase.productName}</h4>
                          <p className="text-sm text-gray-600">
                            {new Date(purchase.date).toLocaleDateString('id-ID', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                        <div>
                          <p className="text-xs text-gray-500">Supplier</p>
                          <p className="text-sm font-semibold text-gray-900">{purchase.supplier}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Jumlah</p>
                          <p className="text-sm font-semibold text-gray-900">{purchase.quantity} unit</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Harga Beli</p>
                          <p className="text-sm font-semibold text-gray-900">
                            Rp {purchase.unitCost.toLocaleString('id-ID')}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Total</p>
                          <p className="text-sm font-bold text-indigo-600">
                            Rp {purchase.totalCost.toLocaleString('id-ID')}
                          </p>
                        </div>
                      </div>

                      {purchase.notes && (
                        <div className="mt-3 p-2 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600">
                            <span className="font-semibold">Catatan:</span> {purchase.notes}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="ml-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        <Check className="h-3 w-3" />
                        Selesai
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Supplier Summary */}
      {purchases.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Ringkasan Supplier</h3>
          <div className="space-y-3">
            {[...new Set(purchases.map(p => p.supplier))].map(supplier => {
              const supplierPurchases = purchases.filter(p => p.supplier === supplier);
              const totalSpent = supplierPurchases.reduce((sum, p) => sum + p.totalCost, 0);
              const totalTransactions = supplierPurchases.length;

              return (
                <div key={supplier} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                      <Truck className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{supplier}</p>
                      <p className="text-sm text-gray-600">{totalTransactions} transaksi</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">
                      Rp {totalSpent.toLocaleString('id-ID')}
                    </p>
                    <p className="text-xs text-gray-600">Total pembelian</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Purchase Modal */}
      {showAddModal && (
        <AddPurchaseModal
          products={products}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
};

export default PurchaseOrder;
