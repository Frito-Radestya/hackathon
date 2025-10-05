import React, { useState } from 'react';
import { Users, ShoppingCart, Plus, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const CollectiveShopping = () => {
  const [activeTab, setActiveTab] = useState('active');

  const collectiveOrders = [
    {
      id: 1,
      title: 'Beli Bersama Mie Instan Indomie',
      organizer: 'Warung Bu Siti',
      participants: 8,
      targetQuantity: 100,
      currentQuantity: 75,
      pricePerUnit: 2200,
      savings: 300,
      deadline: '2024-01-20',
      status: 'active',
      products: [
        { name: 'Indomie Goreng', quantity: 50, price: 2200 },
        { name: 'Indomie Soto', quantity: 25, price: 2200 }
      ]
    },
    {
      id: 2,
      title: 'Beli Bersama Susu UHT',
      organizer: 'Toko Kelontong Pak Joko',
      participants: 5,
      targetQuantity: 50,
      currentQuantity: 50,
      pricePerUnit: 8000,
      savings: 2000,
      deadline: '2024-01-18',
      status: 'completed',
      products: [
        { name: 'Ultra Milk 1L', quantity: 30, price: 8000 },
        { name: 'Dancow 1L', quantity: 20, price: 8000 }
      ]
    }
  ];

  const myOrders = [
    {
      id: 1,
      orderId: 1,
      product: 'Indomie Goreng',
      quantity: 10,
      totalPrice: 22000,
      status: 'pending',
      estimatedDelivery: '2024-01-22'
    },
    {
      id: 2,
      orderId: 2,
      product: 'Ultra Milk 1L',
      quantity: 5,
      totalPrice: 40000,
      status: 'completed',
      estimatedDelivery: '2024-01-20'
    }
  ];

  const nearbyStores = [
    { name: 'Warung Bu Siti', distance: '0.5 km', rating: 4.8 },
    { name: 'Toko Kelontong Pak Joko', distance: '1.2 km', rating: 4.6 },
    { name: 'Minimarket Sumber Rejeki', distance: '2.1 km', rating: 4.4 }
  ];

  const renderActiveOrders = () => (
    <div className="space-y-4">
      {collectiveOrders.filter(order => order.status === 'active').map(order => (
        <div key={order.id} className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{order.title}</h3>
              <p className="text-sm text-gray-600">Diprakarsai oleh {order.organizer}</p>
            </div>
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
              Aktif
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{order.participants}</div>
              <div className="text-sm text-gray-600">Peserta</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{order.currentQuantity}/{order.targetQuantity}</div>
              <div className="text-sm text-gray-600">Kuantitas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">Rp {order.savings.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Hemat per unit</div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Progress</span>
              <span>{Math.round((order.currentQuantity / order.targetQuantity) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full" 
                style={{ width: `${(order.currentQuantity / order.targetQuantity) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-1" />
              Deadline: {order.deadline}
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              Ikut Bergabung
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderMyOrders = () => (
    <div className="space-y-4">
      {myOrders.map(order => (
        <div key={order.id} className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{order.product}</h3>
              <p className="text-sm text-gray-600">Kuantitas: {order.quantity} unit</p>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              order.status === 'completed' 
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {order.status === 'completed' ? 'Selesai' : 'Menunggu'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">Total Harga</p>
              <p className="text-lg font-semibold text-gray-900">Rp {order.totalPrice.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Estimasi Pengiriman</p>
              <p className="text-lg font-semibold text-gray-900">{order.estimatedDelivery}</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-gray-600">
              {order.status === 'completed' ? (
                <CheckCircle className="h-4 w-4 mr-1 text-green-500" />
              ) : (
                <Clock className="h-4 w-4 mr-1 text-yellow-500" />
              )}
              {order.status === 'completed' ? 'Pesanan selesai' : 'Menunggu konfirmasi'}
            </div>
            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              Lihat Detail
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderCreateOrder = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Buat Pesanan Kolektif</h3>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nama Produk
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Contoh: Mie Instan Indomie"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Kuantitas Target
            </label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Harga per Unit
            </label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="2200"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Deadline Pesanan
          </label>
          <input
            type="date"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Deskripsi (Opsional)
          </label>
          <textarea
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            rows="3"
            placeholder="Tambahkan deskripsi untuk pesanan kolektif ini..."
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
        >
          Buat Pesanan Kolektif
        </button>
      </form>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Belanja Kolektif</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Buat Pesanan
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Pesanan Aktif</p>
              <p className="text-2xl font-semibold text-gray-900">
                {collectiveOrders.filter(order => order.status === 'active').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ShoppingCart className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Hemat</p>
              <p className="text-2xl font-semibold text-gray-900">Rp 150,000</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Pesanan Selesai</p>
              <p className="text-2xl font-semibold text-gray-900">
                {collectiveOrders.filter(order => order.status === 'completed').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'active', name: 'Pesanan Aktif' },
              { id: 'my-orders', name: 'Pesanan Saya' },
              { id: 'create', name: 'Buat Pesanan' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'active' && renderActiveOrders()}
          {activeTab === 'my-orders' && renderMyOrders()}
          {activeTab === 'create' && renderCreateOrder()}
        </div>
      </div>

      {/* Nearby Stores */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Toko Terdekat</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {nearbyStores.map((store, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{store.name}</h4>
                  <p className="text-sm text-gray-600">{store.distance} • Rating: {store.rating}/5</p>
                </div>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Lihat Profil
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectiveShopping;
