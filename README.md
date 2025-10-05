# DagangCerdas

**Asisten Bisnis Pribadi untuk Pengusaha Ultra-Mikro**

DagangCerdas adalah aplikasi web progresif (PWA) yang dirancang khusus untuk membantu pemilik warung, toko kelontong, dan pedagang kaki lima dalam mengelola bisnis mereka dengan lebih efisien dan cerdas.

## 🚀 Fitur Utama

### 1. Katalog Cerdas
- Input produk otomatis via kamera ponsel
- Manajemen katalog produk yang mudah
- Pencarian dan filter produk
- Kategori produk yang terorganisir

### 2. Asisten Penjualan
- Rekomendasi proaktif untuk meningkatkan penjualan
- Analisis tren penjualan
- Insight pasar real-time
- Prediksi permintaan produk

### 3. Asisten Stok Cerdas
- Prediksi kapan stok akan habis
- Notifikasi stok menipis
- Manajemen stok otomatis
- Optimasi level stok

### 4. Belanja Kolektif
- Memungkinkan warung-warung kecil untuk "patungan belanja"
- Mendapatkan harga grosir dengan pembelian kolektif
- Platform kolaborasi antar pedagang
- Sistem komisi untuk platform

## 🛠️ Teknologi

- **Frontend**: React.js dengan Vite
- **Backend**: Firebase (Authentication, Firestore, Storage, Cloud Functions)
- **PWA**: Vite PWA Plugin dengan Workbox
- **UI**: Tailwind CSS dengan Lucide React Icons
- **Bahasa**: JavaScript/TypeScript

## 📱 PWA Features

- Installable di perangkat mobile
- Offline capability
- Push notifications
- Responsive design
- Native app-like experience

## 🚀 Instalasi dan Setup

### Prerequisites
- Node.js (v16 atau lebih baru)
- npm atau yarn
- Akun Firebase

### Langkah-langkah

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd dagangcerdas
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Firebase**
   - Buat project baru di [Firebase Console](https://console.firebase.google.com)
   - Enable Authentication, Firestore, dan Storage
   - Copy konfigurasi Firebase ke `src/firebase/config.js`

4. **Konfigurasi Firebase**
   ```javascript
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "your-sender-id",
     appId: "your-app-id"
   };
   ```

5. **Jalankan development server**
   ```bash
   npm run dev
   ```

6. **Build untuk production**
   ```bash
   npm run build
   ```

## 📁 Struktur Proyek

```
dagangcerdas/
├── public/
│   ├── pwa-192x192.png
│   ├── pwa-512x512.png
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   └── Login.jsx
│   │   ├── Dashboard/
│   │   │   └── Dashboard.jsx
│   │   ├── Product/
│   │   │   └── ProductCatalog.jsx
│   │   ├── Sales/
│   │   │   └── SalesAssistant.jsx
│   │   ├── Stock/
│   │   │   └── StockManagement.jsx
│   │   └── Collective/
│   │       └── CollectiveShopping.jsx
│   ├── firebase/
│   │   └── config.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── vite.config.js
└── package.json
```

## 🎯 Target Pengguna

- Pemilik warung kecil
- Toko kelontong
- Pedagang kaki lima
- UMKM mikro
- Koperasi kecil

## 💡 Konsep Inti

DagangCerdas mengubah paradigma dari alat pencatat pasif menjadi platform asistensi bisnis yang proaktif dan kolektif, memberikan kekuatan kompetitif toko besar ke tangan pedagang kecil.

## 🔧 Fitur Teknis

- **Responsive Design**: Optimal di semua perangkat
- **Offline Support**: Bekerja tanpa koneksi internet
- **Real-time Sync**: Sinkronisasi data real-time
- **Camera Integration**: Input produk via kamera
- **Push Notifications**: Notifikasi stok dan rekomendasi
- **Progressive Web App**: Installable seperti aplikasi native

## 📊 Model Bisnis

- **Freemium**: Fitur dasar gratis
- **Premium**: Fitur advanced berbayar
- **Komisi**: Dari transaksi belanja kolektif
- **Partnership**: Dengan supplier dan distributor

## 🤝 Kontribusi

Kami menyambut kontribusi dari developer yang ingin membantu mengembangkan DagangCerdas. Silakan buat issue atau pull request.

## 📄 Lisensi

MIT License - lihat file LICENSE untuk detail.

## 📞 Kontak

- Email: support@dagangcerdas.com
- Website: https://dagangcerdas.com
- Twitter: @DagangCerdas

---

**DagangCerdas** - Memberdayakan pedagang kecil dengan teknologi cerdas! 🚀