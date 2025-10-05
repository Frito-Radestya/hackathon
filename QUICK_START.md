# 🚀 Quick Start Guide - DagangCerdas

## Instalasi Cepat

```bash
# 1. Masuk ke folder project
cd dagangcerdas

# 2. Install dependencies (sudah dilakukan)
npm install

# 3. Jalankan development server
npm run dev
```

Server akan berjalan di `http://localhost:5173`

## 🔥 Fitur Baru - Desain Modern

### ✨ Halaman Login
- Split-screen design dengan gradient
- Form modern dengan icon
- Responsive mobile-first
- Smooth animations

### 📊 Dashboard
- Header sticky dengan navigation modern
- Stats cards dengan warna-warni
- Quick actions grid
- Activity timeline
- Mobile menu hamburger

## 🎨 Teknologi

- **React 19** - Framework UI
- **Vite 7** - Build tool super cepat
- **Tailwind CSS 3** - Utility-first CSS
- **Lucide React** - Icon library modern
- **Firebase** - Backend & Auth
- **PWA** - Progressive Web App support

## 📱 Responsive Design

Website otomatis menyesuaikan dengan ukuran layar:
- 📱 Mobile (< 640px)
- 📱 Tablet (640px - 1024px)
- 💻 Desktop (> 1024px)

## 🎯 Cara Menggunakan

1. **Buka browser** ke `http://localhost:5173`
2. **Login/Register** dengan email dan password
3. **Explore dashboard** dengan menu navigasi
4. **Klik quick actions** untuk akses cepat fitur

## 🔧 Konfigurasi Firebase

Jika ingin menggunakan Firebase sendiri:

1. Copy `.env.example` ke `.env`
2. Isi dengan credentials Firebase Anda:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-domain
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

## 🐛 Troubleshooting

### Server tidak jalan?
```bash
# Kill proses yang menggunakan port 5173
npx kill-port 5173

# Jalankan ulang
npm run dev
```

### Tailwind tidak bekerja?
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Build error?
```bash
# Clear cache dan rebuild
npm run build
```

## 📦 Build Production

```bash
# Build untuk production
npm run build

# Preview build
npm run preview
```

File hasil build ada di folder `dist/`

## 🎨 Customisasi Warna

Edit `tailwind.config.js` untuk mengubah color scheme:

```js
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color',
    }
  }
}
```

## 📝 Struktur File

```
dagangcerdas/
├── public/           # Static assets
├── src/
│   ├── components/   # React components
│   │   ├── Auth/     # Login/Register
│   │   ├── Dashboard/
│   │   ├── Product/
│   │   ├── Sales/
│   │   ├── Stock/
│   │   └── Collective/
│   ├── firebase/     # Firebase config
│   ├── App.jsx       # Main app
│   └── main.jsx      # Entry point
├── package.json
└── vite.config.js
```

## 💡 Tips

- Gunakan **Chrome DevTools** untuk inspect responsive
- Test di **mobile device** untuk PWA experience
- Gunakan **React DevTools** extension untuk debugging
- Check **Network tab** untuk monitor API calls

## 🆘 Butuh Bantuan?

- Lihat `DESIGN_UPDATES.md` untuk detail perubahan
- Lihat `README.md` untuk dokumentasi lengkap
- Check console browser untuk error messages

## 🎉 Selamat Coding!

Website DagangCerdas sekarang punya desain modern dan responsif! 🚀
