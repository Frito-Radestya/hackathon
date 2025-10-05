import { useState, useEffect } from 'react';

/**
 * Custom hook untuk menyimpan state ke localStorage
 * Data akan persist meskipun page di-refresh
 */
export function useLocalStorage(key, initialValue) {
  // State untuk menyimpan value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Ambil dari localStorage
      const item = window.localStorage.getItem(key);
      // Parse stored json atau return initialValue jika tidak ada
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return initialValue;
    }
  });

  // Return wrapped version of useState's setter function yang
  // persist value ke localStorage
  const setValue = (value) => {
    try {
      // Allow value to be a function seperti useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);
      
      // Save to localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  };

  return [storedValue, setValue];
}

/**
 * Hook untuk sync data dengan Firestore (untuk implementasi nanti)
 */
export function useFirestoreSync(collection, userId) {
  // TODO: Implement Firestore sync
  // Untuk sekarang return dummy data
  return {
    data: null,
    loading: false,
    error: null,
    save: async (data) => {
      console.log('Saving to Firestore:', data);
      // Implement Firestore save logic here
    }
  };
}
