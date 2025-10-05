import React, { useState } from 'react';
import { 
  BarChart3, 
  Package, 
  ShoppingCart, 
  Camera, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Store,
  LogOut,
  Menu,
  X,
  Bell,
  FileText
} from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { useApp } from '../../context/AppContext';
import ProductCatalog from '../Product/ProductCatalog';
import SalesAssistant from '../Sales/SalesAssistant';
import StockManagement from '../Stock/StockManagement';
import SalesReport from '../Sales/SalesReport';
import PurchaseOrder from '../Purchase/PurchaseOrder';
import TutorialChatbot from '../Tutorial/TutorialChatbot';

const Dashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  
  // Get data from context
  const { 
    products, 
    getTodayRevenue, 
    getLowStockProducts,
    activities
  } = useApp();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  // Calculate stats from real data
  const todayRevenue = getTodayRevenue();
  const lowStockCount = getLowStockProducts().length;
  const totalStockValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  
  const stats = [
    { 
      name: 'Total Penjualan Hari Ini', 
      value: `Rp ${todayRevenue.toLocaleString('id-ID')}`, 
      icon: TrendingUp, 
      change: todayRevenue > 0 ? '+' + Math.round((todayRevenue / 1000000) * 100) + '%' : '0%'
    },
    { 
      name: 'Produk Tersedia', 
      value: products.length.toString(), 
      icon: Package, 
      change: `${products.length} item` 
    },
    { 
      name: 'Stok Menipis', 
      value: lowStockCount.toString(), 
      icon: AlertTriangle, 
      change: lowStockCount > 0 ? 'Perhatian' : 'Aman' 
    },
    { 
      name: 'Nilai Inventory', 
      value: `Rp ${totalStockValue.toLocaleString('id-ID')}`, 
      icon: ShoppingCart, 
      change: 'Total Aset' 
    }
  ];

  const quickActions = [
    { name: 'Tambah Produk', icon: Camera, action: () => setActiveTab('catalog') },
    { name: 'Cek Stok', icon: Package, action: () => setActiveTab('stock') },
    { name: 'Rekomendasi AI', icon: TrendingUp, action: () => setActiveTab('sales') }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'catalog':
        return <ProductCatalog />;
      case 'sales':
        return <SalesAssistant />;
      case 'stock':
        return <StockManagement />;
      case 'report':
        return <SalesReport />;
      case 'purchase':
        return <PurchaseOrder />;
      default:
        return (
          <div className="space-y-6">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 rounded-2xl shadow-2xl shadow-blue-500/20 p-6 sm:p-8 lg:p-10 text-white relative overflow-hidden animate-fade-in">
              <div className="absolute top-0 right-0 w-40 h-40 sm:w-72 sm:h-72 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-56 sm:h-56 bg-purple-400 opacity-20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 leading-tight">
                  Selamat Datang, {user?.email?.split('@')[0] || 'Pengguna'}! 👋
                </h2>
                <p className="text-base sm:text-lg text-blue-50 mb-5 max-w-2xl">Kelola bisnis Anda dengan lebih cerdas dan efisien</p>
                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={() => setShowTutorial(true)}
                    className="bg-white/20 backdrop-blur-md hover:bg-white/30 active:bg-white/40 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 touch-manipulation shadow-lg hover:shadow-xl hover:scale-105"
                  >
                    📚 Panduan
                  </button>
                  <button 
                    onClick={() => setActiveTab('catalog')}
                    className="bg-white text-blue-600 hover:bg-blue-50 active:bg-blue-100 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 touch-manipulation shadow-lg hover:shadow-xl hover:scale-105"
                  >
                    🚀 Mulai Sekarang
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Overview - Modern Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {stats.map((stat, idx) => (
                <div key={stat.name} className="group bg-white rounded-2xl shadow-md hover:shadow-xl active:shadow-lg transition-all duration-300 p-5 sm:p-6 border border-gray-100 hover:border-gray-200 touch-manipulation hover:-translate-y-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-gray-600 mb-2 truncate uppercase tracking-wide">{stat.name}</p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3 break-words">{stat.value}</p>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${
                        stat.change.includes('+') ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white' :
                        stat.change.includes('Perhatian') ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' :
                        'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                    <div className={`flex-shrink-0 p-3 sm:p-4 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300 ${
                      idx === 0 ? 'bg-gradient-to-br from-emerald-500 to-green-600' :
                      idx === 1 ? 'bg-gradient-to-br from-blue-500 to-cyan-600' :
                      idx === 2 ? 'bg-gradient-to-br from-amber-500 to-orange-600' :
                      'bg-gradient-to-br from-purple-500 to-pink-600'
                    }`}>
                      <stat.icon className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions - Modern Grid */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 sm:p-7">
              <div className="flex items-center justify-between mb-5 sm:mb-7">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">⚡ Aksi Cepat</h3>
                <span className="text-xs sm:text-sm text-gray-500 hidden sm:inline font-medium">Pilih untuk memulai</span>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {quickActions.map((action, idx) => (
                  <button
                    key={action.name}
                    onClick={action.action}
                    className="group relative bg-gradient-to-br from-white to-gray-50 hover:from-gray-50 hover:to-white border-2 border-gray-200 hover:border-gray-300 active:border-blue-500 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:shadow-xl active:shadow-lg touch-manipulation hover:-translate-y-1"
                  >
                    <div className={`inline-flex p-3 sm:p-4 rounded-2xl mb-3 sm:mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300 ${
                      idx === 0 ? 'bg-gradient-to-br from-blue-500 to-cyan-600' :
                      idx === 1 ? 'bg-gradient-to-br from-purple-500 to-pink-600' :
                      'bg-gradient-to-br from-emerald-500 to-green-600'
                    }`}>
                      <action.icon className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                    </div>
                    <p className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
                      {action.name}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Activity - Modern Timeline - DYNAMIC */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h3 className="text-base sm:text-lg font-bold text-gray-900">Aktivitas Terbaru</h3>
                {activities.length > 5 && (
                  <button className="text-xs sm:text-sm text-blue-600 active:text-blue-700 font-medium touch-manipulation">
                    Lihat Semua ({activities.length})
                  </button>
                )}
              </div>
              
              {activities.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600 text-sm">Belum ada aktivitas</p>
                  <p className="text-gray-500 text-xs mt-1">Mulai tambah produk atau penjualan</p>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {activities.slice(0, 5).map((activity) => {
                    const getActivityIcon = () => {
                      switch (activity.icon) {
                        case 'success':
                          return { icon: CheckCircle, color: 'bg-green-100 text-green-600' };
                        case 'warning':
                          return { icon: AlertTriangle, color: 'bg-yellow-100 text-yellow-600' };
                        case 'error':
                          return { icon: AlertTriangle, color: 'bg-red-100 text-red-600' };
                        default:
                          return { icon: TrendingUp, color: 'bg-blue-100 text-blue-600' };
                      }
                    };
                    
                    const { icon: Icon, color } = getActivityIcon();
                    
                    // Calculate time ago
                    const timeAgo = () => {
                      const now = new Date();
                      const activityTime = new Date(activity.timestamp);
                      const diffMs = now - activityTime;
                      const diffMins = Math.floor(diffMs / 60000);
                      const diffHours = Math.floor(diffMs / 3600000);
                      const diffDays = Math.floor(diffMs / 86400000);
                      
                      if (diffMins < 1) return 'Baru saja';
                      if (diffMins < 60) return `${diffMins} menit yang lalu`;
                      if (diffHours < 24) return `${diffHours} jam yang lalu`;
                      return `${diffDays} hari yang lalu`;
                    };
                    
                    return (
                      <div key={activity.id} className="flex items-start space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-xl active:bg-gray-50 transition-colors touch-manipulation">
                        <div className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 ${color} rounded-full flex items-center justify-center`}>
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-gray-900 leading-tight">{activity.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{timeAgo()}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  const navigationItems = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'catalog', name: 'Katalog', icon: Package },
    { id: 'sales', name: 'Asisten Penjualan', icon: TrendingUp },
    { id: 'purchase', name: 'Pembelian', icon: ShoppingCart },
    { id: 'stock', name: 'Stok', icon: Package },
    { id: 'report', name: 'Laporan', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Modern Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo & Brand */}
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-xl">
                <Store className="h-6 w-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  DagangCerdas
                </h1>
                <p className="text-xs text-gray-500">Asisten Bisnis Anda</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </button>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center space-x-3">
              <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors relative">
                <Bell className="h-5 w-5 text-gray-600" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              <button 
                onClick={handleLogout}
                className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <LogOut className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Keluar</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6 text-gray-600" />
                ) : (
                  <Menu className="h-6 w-6 text-gray-600" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <nav className="px-4 py-4 space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </button>
              ))}
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 border-t border-gray-200 mt-2 pt-4"
              >
                <LogOut className="h-5 w-5" />
                <span>Keluar</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* Tutorial Chatbot */}
      {showTutorial && (
        <TutorialChatbot onClose={() => setShowTutorial(false)} />
      )}
    </div>
  );
};

export default Dashboard;
