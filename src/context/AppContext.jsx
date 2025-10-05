import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Products state dengan localStorage - MULAI KOSONG
  const [products, setProducts] = useLocalStorage('dagangcerdas_products', []);

  // Sales state - MULAI KOSONG
  const [sales, setSales] = useLocalStorage('dagangcerdas_sales', []);

  // Purchases state - BARU untuk tracking pembelian dari distributor
  const [purchases, setPurchases] = useLocalStorage('dagangcerdas_purchases', []);

  // Stock alerts
  const [stockAlerts, setStockAlerts] = useLocalStorage('dagangcerdas_alerts', []);

  // Activity log - BARU untuk tracking aktivitas
  const [activities, setActivities] = useLocalStorage('dagangcerdas_activities', []);

  // Business info
  const [businessInfo, setBusinessInfo] = useLocalStorage('dagangcerdas_business', {
    name: 'Warung Saya',
    owner: '',
    address: '',
    phone: ''
  });

  // Helper function untuk log activity
  const logActivity = (type, message, icon = 'info') => {
    const newActivity = {
      id: Date.now(),
      type,
      message,
      icon,
      timestamp: new Date().toISOString()
    };
    // Keep only last 20 activities
    setActivities([newActivity, ...activities.slice(0, 19)]);
  };

  // Helper functions
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setProducts([...products, newProduct]);
    
    // Log activity
    logActivity('product_added', `Produk "${product.name}" berhasil ditambahkan`, 'success');
    
    return newProduct;
  };

  const updateProduct = (id, updates) => {
    const product = products.find(p => p.id === id);
    setProducts(products.map(p => p.id === id ? { ...p, ...updates } : p));
    
    // Log activity for stock updates
    if (updates.stock !== undefined && product) {
      const diff = updates.stock - product.stock;
      if (diff > 0) {
        logActivity('stock_added', `Stok "${product.name}" ditambah ${diff} unit (${product.stock} → ${updates.stock})`, 'info');
      } else if (diff < 0) {
        logActivity('stock_reduced', `Stok "${product.name}" dikurangi ${Math.abs(diff)} unit (${product.stock} → ${updates.stock})`, 'info');
      }
      
      // Alert if stock is low
      if (updates.stock < 10 && updates.stock > 0) {
        logActivity('stock_low', `Stok "${product.name}" menipis (${updates.stock} unit tersisa)`, 'warning');
      } else if (updates.stock === 0) {
        logActivity('stock_empty', `Stok "${product.name}" habis!`, 'error');
      }
    }
  };

  const deleteProduct = (id) => {
    const product = products.find(p => p.id === id);
    setProducts(products.filter(p => p.id !== id));
    
    if (product) {
      logActivity('product_deleted', `Produk "${product.name}" dihapus`, 'info');
    }
  };

  const addSale = (sale) => {
    const newSale = {
      ...sale,
      id: Date.now(),
      date: new Date().toISOString()
    };
    setSales([newSale, ...sales]);
    
    // Update stock
    const product = products.find(p => p.id === sale.productId);
    if (product) {
      const newStock = product.stock - sale.quantity;
      updateProduct(product.id, { stock: newStock });
      
      // Log sale activity
      logActivity('sale_made', `Terjual: ${sale.quantity}x "${sale.productName}" - Rp ${sale.total.toLocaleString()}`, 'success');
    }
    
    return newSale;
  };

  const getTodaySales = () => {
    const today = new Date().toDateString();
    return sales.filter(s => new Date(s.date).toDateString() === today);
  };

  const getTodayRevenue = () => {
    return getTodaySales().reduce((sum, sale) => sum + sale.total, 0);
  };

  const getLowStockProducts = (threshold = 10) => {
    return products.filter(p => p.stock <= threshold);
  };

  // Sales report helper functions
  const getSalesByDate = (date) => {
    const targetDate = new Date(date).toDateString();
    return sales.filter(s => new Date(s.date).toDateString() === targetDate);
  };

  const getSalesByMonth = (year, month) => {
    return sales.filter(s => {
      const saleDate = new Date(s.date);
      return saleDate.getFullYear() === parseInt(year) && 
             saleDate.getMonth() === parseInt(month) - 1;
    });
  };

  const getSalesByYear = (year) => {
    return sales.filter(s => new Date(s.date).getFullYear() === parseInt(year));
  };

  const getRevenueByPeriod = (periodSales) => {
    return periodSales.reduce((sum, sale) => sum + sale.total, 0);
  };

  // Purchase helper functions
  const addPurchase = (purchase) => {
    const newPurchase = {
      ...purchase,
      id: Date.now(),
      date: new Date().toISOString()
    };
    setPurchases([newPurchase, ...purchases]);
    
    // Update stock
    const product = products.find(p => p.id === purchase.productId);
    if (product) {
      const newStock = product.stock + purchase.quantity;
      updateProduct(product.id, { stock: newStock });
      
      // Log purchase activity
      logActivity(
        'purchase_made', 
        `Pembelian: ${purchase.quantity}x "${purchase.productName}" dari ${purchase.supplier} - Rp ${purchase.totalCost.toLocaleString()}`, 
        'success'
      );
    }
    
    return newPurchase;
  };

  const getTodayPurchases = () => {
    const today = new Date().toDateString();
    return purchases.filter(p => new Date(p.date).toDateString() === today);
  };

  const getTotalPurchaseValue = () => {
    return purchases.reduce((sum, purchase) => sum + purchase.totalCost, 0);
  };

  const value = {
    // State
    products,
    sales,
    purchases,
    stockAlerts,
    activities,
    businessInfo,
    
    // Setters
    setProducts,
    setSales,
    setPurchases,
    setStockAlerts,
    setActivities,
    setBusinessInfo,
    
    // Helper functions
    addProduct,
    updateProduct,
    deleteProduct,
    addSale,
    getTodaySales,
    getTodayRevenue,
    getLowStockProducts,
    logActivity,
    
    // Sales report functions
    getSalesByDate,
    getSalesByMonth,
    getSalesByYear,
    getRevenueByPeriod,
    
    // Purchase functions
    addPurchase,
    getTodayPurchases,
    getTotalPurchaseValue
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
