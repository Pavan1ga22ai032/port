import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
      
      // Additional backup to ensure data persistence
      try {
        const backupKey = `${key}_backup`;
        window.localStorage.setItem(backupKey, JSON.stringify(valueToStore));
      } catch (backupError) {
        console.warn('Backup storage failed:', backupError);
      }
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  };

  // Ensure data is saved immediately when component mounts
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error persisting ${key} on mount:`, error);
    }
  }, [key, storedValue]);
  return [storedValue, setValue] as const;
}