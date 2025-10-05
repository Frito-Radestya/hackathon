import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Konfigurasi Firebase - Ganti dengan konfigurasi project Anda
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCYKYi74KeGg5m610l7NxD4rAvQTkYMHiQ",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "dagangcerdas-5d483.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "dagangcerdas-5d483",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "dagangcerdas-5d483.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "954561431741",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:954561431741:web:ffe87586c02b7cd9ba0fd4",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-PE5FW30DTH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
