import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const ExpoSecureStoreAdapter = {
  getItem: (key: string) => {
    if (Platform.OS === 'web') {
      // On vérifie si on est bien dans un navigateur avant d'utiliser localStorage
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(key);
      }
      return null;
    }
    return SecureStore.getItemAsync(key);
  },
  setItem: (key: string, value: string) => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } else {
      SecureStore.setItemAsync(key, value);
    }
  },
  removeItem: (key: string) => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } else {
      SecureStore.deleteItemAsync(key);
    }
  },
};

const supabaseUrl = 'https://lmqbiluvbpxoxqqrggvw.supabase.co'; // Remettez votre URL
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxtcWJpbHV2YnB4b3hxcXJnZ3Z3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2MjAxNjMsImV4cCI6MjA4MzE5NjE2M30.Erjjz-g-U-6JqnpMqR-ZbZA5xVAh-FkyA3zEyPRnsq4';  // Remettez votre clé

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});