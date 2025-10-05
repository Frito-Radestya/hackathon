# Setup Instructions - DagangCerdas

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Firebase

#### A. Buat Project Firebase
1. Buka [Firebase Console](https://console.firebase.google.com)
2. Klik "Add project"
3. Masukkan nama project: `dagangcerdas`
4. Pilih region: `asia-southeast1` (Singapore)
5. Enable Google Analytics (opsional)

#### B. Enable Firebase Services
1. **Authentication**
   - Buka Authentication > Sign-in method
   - Enable "Email/Password"

2. **Firestore Database**
   - Buka Firestore Database
   - Klik "Create database"
   - Pilih "Start in test mode"
   - Pilih region: `asia-southeast1`

3. **Storage**
   - Buka Storage
   - Klik "Get started"
   - Pilih "Start in test mode"

#### C. Get Firebase Config
1. Buka Project Settings (gear icon)
2. Scroll ke "Your apps"
3. Klik "Web app" icon
4. Masukkan app nickname: `dagangcerdas-web`
5. Copy konfigurasi Firebase

#### D. Update Firebase Config
Buka `src/firebase/config.js` dan ganti dengan konfigurasi Anda:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...", // Ganti dengan API key Anda
  authDomain: "dagangcerdas-xxxxx.firebaseapp.com",
  projectId: "dagangcerdas-xxxxx",
  storageBucket: "dagangcerdas-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef..."
};
```

### 3. Run Development Server
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

## 📱 PWA Setup

### 1. Generate PWA Icons
Buat icon PWA dengan ukuran:
- 192x192 px (pwa-192x192.png)
- 512x512 px (pwa-512x512.png)

Letakkan di folder `public/`

### 2. Test PWA
1. Buka aplikasi di browser
2. Klik "Install" di address bar (Chrome)
3. Atau buka menu > "Add to Home Screen" (Mobile)

## 🔧 Production Deployment

### 1. Build Application
```bash
npm run build
```

### 2. Deploy Options

#### Option A: Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

#### Option B: Vercel
```bash
npm install -g vercel
vercel
```

#### Option C: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 🛠️ Development Tips

### 1. Hot Reload
Aplikasi akan otomatis reload saat ada perubahan file.

### 2. Debug Mode
Untuk debug Firebase, buka browser DevTools > Console.

### 3. Offline Testing
1. Buka DevTools > Application > Service Workers
2. Check "Offline" untuk test offline mode

## 📊 Database Structure

### Firestore Collections

#### Users Collection
```javascript
users: {
  userId: {
    email: string,
    businessName: string,
    createdAt: timestamp,
    lastLogin: timestamp
  }
}
```

#### Products Collection
```javascript
products: {
  productId: {
    name: string,
    category: string,
    price: number,
    stock: number,
    image: string,
    barcode: string,
    userId: string,
    createdAt: timestamp
  }
}
```

#### Orders Collection
```javascript
orders: {
  orderId: {
    userId: string,
    products: array,
    totalAmount: number,
    status: string,
    createdAt: timestamp
  }
}
```

## 🔐 Security Rules

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Products are public read, but only owner can write
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

### Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /images/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 🐛 Troubleshooting

### Common Issues

1. **Firebase Config Error**
   - Pastikan semua field di config sudah benar
   - Check console untuk error message

2. **Authentication Not Working**
   - Pastikan Email/Password sudah di-enable di Firebase Console
   - Check browser console untuk error

3. **PWA Not Installing**
   - Pastikan HTTPS (required untuk PWA)
   - Check manifest.json sudah benar
   - Test di Chrome DevTools > Application > Manifest

4. **Camera Not Working**
   - Pastikan izin kamera sudah diberikan
   - Test di HTTPS (required untuk camera access)

## 📞 Support

Jika mengalami masalah, silakan:
1. Check console untuk error message
2. Baca dokumentasi Firebase
3. Buat issue di repository

---

**Happy Coding! 🚀**
