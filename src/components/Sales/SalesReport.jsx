import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  TrendingUp, 
  DollarSign, 
  Package, 
  ChevronDown,
  FileText,
  Download,
  Filter
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const SalesReport = () => {
  const { sales, products } = useApp();
  const [filterType, setFilterType] = useState('day'); // 'day', 'month', 'year'
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());

  // Filter sales based on selected filter type
  const filteredSales = useMemo(() => {
    if (!sales || sales.length === 0) return [];

    return sales.filter(sale => {
      const saleDate = new Date(sale.date);
      
      switch (filterType) {
        case 'day':
          const selectedDay = new Date(selectedDate);
          return saleDate.toDateString() === selectedDay.toDateString();
        
        case 'month':
          const [year, month] = selectedMonth.split('-');
          return saleDate.getFullYear() === parseInt(year) && 
                 saleDate.getMonth() === parseInt(month) - 1;
        
        case 'year':
          return saleDate.getFullYear() === parseInt(selectedYear);
        
        default:
          return true;
      }
    });
  }, [sales, filterType, selectedDate, selectedMonth, selectedYear]);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalRevenue = filteredSales.reduce((sum, sale) => sum + sale.total, 0);
    const totalItems = filteredSales.reduce((sum, sale) => sum + sale.quantity, 0);
    const totalTransactions = filteredSales.length;
    const avgTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

    return {
      totalRevenue,
      totalItems,
      totalTransactions,
      avgTransaction
    };
  }, [filteredSales]);

  // Group sales by product
  const productSales = useMemo(() => {
    const grouped = {};
    
    filteredSales.forEach(sale => {
      if (!grouped[sale.productId]) {
        grouped[sale.productId] = {
          productId: sale.productId,
          productName: sale.productName,
          quantity: 0,
          revenue: 0,
          transactions: 0
        };
      }
      
      grouped[sale.productId].quantity += sale.quantity;
      grouped[sale.productId].revenue += sale.total;
      grouped[sale.productId].transactions += 1;
    });

    return Object.values(grouped).sort((a, b) => b.revenue - a.revenue);
  }, [filteredSales]);

  // Get filter label
  const getFilterLabel = () => {
    switch (filterType) {
      case 'day':
        return new Date(selectedDate).toLocaleDateString('id-ID', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        });
      case 'month':
        const [year, month] = selectedMonth.split('-');
        return new Date(year, month - 1).toLocaleDateString('id-ID', { 
          year: 'numeric', 
          month: 'long' 
        });
      case 'year':
        return `Tahun ${selectedYear}`;
      default:
        return '';
    }
  };

  // Export to CSV (simple implementation)
  const handleExport = () => {
    const csvContent = [
      ['Tanggal', 'Produk', 'Jumlah', 'Harga Satuan', 'Total'],
      ...filteredSales.map(sale => [
        new Date(sale.date).toLocaleString('id-ID'),
        sale.productName,
        sale.quantity,
        sale.price,
        sale.total
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-penjualan-${getFilterLabel()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-xl p-6 sm:p-8 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Laporan Penjualan</h2>
              <p className="text-purple-100 text-sm mt-1">Analisis data penjualan bisnis Anda</p>
            </div>
          </div>
          <button
            onClick={handleExport}
            disabled={filteredSales.length === 0}
            className="bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-5 w-5 text-gray-600" />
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
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="day">Per Hari</option>
              <option value="month">Per Bulan</option>
              <option value="year">Per Tahun</option>
            </select>
          </div>

          {/* Date Selector */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Pilih Periode
            </label>
            {filterType === 'day' && (
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            )}
            {filterType === 'month' && (
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            )}
            {filterType === 'year' && (
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {[...Array(5)].map((_, i) => {
                  const year = new Date().getFullYear() - i;
                  return <option key={year} value={year}>{year}</option>;
                })}
              </select>
            )}
          </div>
        </div>

        <div className="mt-4 p-3 bg-purple-50 rounded-lg">
          <p className="text-sm text-purple-900">
            <span className="font-semibold">Periode: </span>
            {getFilterLabel()}
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-500">Total Pendapatan</p>
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            Rp {stats.totalRevenue.toLocaleString('id-ID')}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-500">Total Transaksi</p>
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {stats.totalTransactions}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-500">Total Item Terjual</p>
            <div className="p-2 bg-purple-100 rounded-lg">
              <Package className="h-5 w-5 text-purple-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {stats.totalItems}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-500">Rata-rata Transaksi</p>
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-orange-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            Rp {Math.round(stats.avgTransaction).toLocaleString('id-ID')}
          </p>
        </div>
      </div>

      {/* Product Sales Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Penjualan per Produk</h3>
        
        {productSales.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Package className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-gray-600">Tidak ada data penjualan</p>
            <p className="text-gray-500 text-sm mt-1">untuk periode yang dipilih</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Produk</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Terjual</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Transaksi</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Pendapatan</th>
                </tr>
              </thead>
              <tbody>
                {productSales.map((item, index) => (
                  <tr key={item.productId} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm ${
                          index === 0 ? 'bg-yellow-500' :
                          index === 1 ? 'bg-gray-400' :
                          index === 2 ? 'bg-orange-500' :
                          'bg-blue-500'
                        }`}>
                          {index + 1}
                        </div>
                        <span className="font-medium text-gray-900">{item.productName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right font-semibold text-gray-900">
                      {item.quantity} unit
                    </td>
                    <td className="py-4 px-4 text-right text-gray-600">
                      {item.transactions}x
                    </td>
                    <td className="py-4 px-4 text-right font-bold text-green-600">
                      Rp {item.revenue.toLocaleString('id-ID')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Riwayat Transaksi</h3>
        
        {filteredSales.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FileText className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-gray-600">Tidak ada transaksi</p>
            <p className="text-gray-500 text-sm mt-1">untuk periode yang dipilih</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredSales.map((sale) => (
              <div key={sale.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{sale.productName}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(sale.date).toLocaleString('id-ID', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">
                    Rp {sale.total.toLocaleString('id-ID')}
                  </p>
                  <p className="text-sm text-gray-600">
                    {sale.quantity} x Rp {sale.price.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesReport;
