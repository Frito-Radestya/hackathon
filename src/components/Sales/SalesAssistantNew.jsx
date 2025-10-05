import React, { useState, useEffect } from 'react';
import { TrendingUp, Lightbulb, Target, BarChart3, Sparkles, Zap, TrendingDown, AlertTriangle, Plus, ShoppingCart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getSalesRecommendations, generateBusinessInsights } from '../../services/aiService';
import AddSaleModal from './AddSaleModal';

const SalesAssistant = () => {
  const { products, sales, getTodayRevenue, addSale } = useApp();
  const [recommendations, setRecommendations] = useState([]);
  const [insights, setInsights] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddSaleModal, setShowAddSaleModal] = useState(false);

  useEffect(() => {
    // Generate AI recommendations
    const loadRecommendations = async () => {
      setIsLoading(true);
      
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const aiRecommendations = getSalesRecommendations(products, sales);
      const businessInsights = generateBusinessInsights(products, sales);
      
      setRecommendations(aiRecommendations);
      setInsights(businessInsights);
      setIsLoading(false);
    };

    loadRecommendations();
  }, [products, sales]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'bestseller': return <TrendingUp className="h-5 w-5" />;
      case 'slow_moving': return <TrendingDown className="h-5 w-5" />;
      case 'timing': return <Target className="h-5 w-5" />;
      case 'bundling': return <Lightbulb className="h-5 w-5" />;
      default: return <Sparkles className="h-5 w-5" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
            <Sparkles className="h-6 w-6 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="text-gray-700 font-medium">AI sedang menganalisis data...</p>
        </div>
      </div>
    );
  }

  const handleAddSale = (saleData) => {
    addSale(saleData);
    setShowAddSaleModal(false);
    // Reload recommendations
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold">Asisten Penjualan AI</h2>
            </div>
            <p className="text-blue-100">Rekomendasi cerdas untuk meningkatkan penjualan Anda</p>
          </div>
          <button
            onClick={() => setShowAddSaleModal(true)}
            className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            <span className="hidden sm:inline">Tambah Penjualan</span>
          </button>
        </div>
      </div>

      {/* Business Insights Cards */}
      {insights && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Total Revenue</h3>
              <div className="bg-green-100 p-2 rounded-lg">
                <BarChart3 className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-2">
              Rp {insights.revenue.total.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">
              Rata-rata: Rp {Math.round(insights.revenue.average).toLocaleString()}/transaksi
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Inventory Value</h3>
              <div className="bg-blue-100 p-2 rounded-lg">
                <Target className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-2">
              Rp {insights.inventory.stockValue.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">
              {insights.inventory.totalProducts} produk, {insights.inventory.totalStock} unit
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Performance</h3>
              <div className="bg-purple-100 p-2 rounded-lg">
                <TrendingUp className="h-5 w-5 text-purple-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-2">
              {insights.performance.salesCount}
            </p>
            <p className="text-sm text-gray-600">
              Total transaksi penjualan
            </p>
          </div>
        </div>
      )}

      {/* AI Recommendations */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <Zap className="h-6 w-6 text-yellow-500" />
          <h3 className="text-xl font-bold text-gray-900">Rekomendasi AI</h3>
          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            POWERED BY AI
          </span>
        </div>

        {recommendations.length === 0 ? (
          <div className="text-center py-8">
            <AlertTriangle className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600">Belum ada rekomendasi. Tambahkan lebih banyak data penjualan.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <div
                key={index}
                className="border-2 border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${getPriorityColor(rec.priority)}`}>
                    {getTypeIcon(rec.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-bold text-gray-900">{rec.title}</h4>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${getPriorityColor(rec.priority)}`}>
                        {rec.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-3">{rec.message}</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1 bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <p className="text-sm font-semibold text-blue-900 mb-1">💡 Aksi yang Disarankan:</p>
                        <p className="text-sm text-blue-800">{rec.action}</p>
                      </div>
                      <div className="flex-1 bg-purple-50 border border-purple-200 rounded-lg p-3">
                        <p className="text-sm font-semibold text-purple-900 mb-1">📊 Insight:</p>
                        <p className="text-sm text-purple-800">{rec.insight}</p>
                      </div>
                    </div>
                    {rec.products && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-600">
                          <strong>Produk:</strong> {rec.products.join(', ')}
                        </p>
                      </div>
                    )}
                    {rec.product && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-600">
                          <strong>Produk:</strong> {rec.product}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Business Suggestions */}
      {insights && insights.suggestions && (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-6 w-6 text-purple-600" />
            <h3 className="text-lg font-bold text-gray-900">Saran Bisnis</h3>
          </div>
          <ul className="space-y-2">
            {insights.suggestions.map((suggestion, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-700">
                <span className="text-purple-600 font-bold">•</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Refresh Button */}
      <div className="text-center">
        <button
          onClick={() => window.location.reload()}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all inline-flex items-center gap-2"
        >
          <Sparkles className="h-5 w-5" />
          Refresh Rekomendasi AI
        </button>
      </div>

      {/* Add Sale Modal */}
      {showAddSaleModal && (
        <AddSaleModal
          products={products}
          onClose={() => setShowAddSaleModal(false)}
          onSave={handleAddSale}
        />
      )}
    </div>
  );
};

export default SalesAssistant;
