// This file is kept for compatibility but no longer used
// The app now uses SQLite for local storage instead of Supabase

import { Alert, Platform } from 'react-native';

// Show a warning that Supabase is not being used
if (Platform.OS !== 'web') {
  console.warn(
    'Supabase integration has been replaced with local SQLite storage. The app now works completely offline.'
  );
}

// Helper function to check if Supabase is properly configured
export const isSupabaseConfigured = () => false; // Always return false since we're not using Supabase

// Export a mock supabase object to prevent errors in existing code
export const supabase = {
  auth: {
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signInWithPassword: () => Promise.resolve({ error: new Error('Supabase is not configured') }),
    signUp: () => Promise.resolve({ error: new Error('Supabase is not configured') }),
    signOut: () => Promise.resolve({ error: null }),
    setSession: () => Promise.resolve({ error: null }),
    signInWithOAuth: () => Promise.resolve({ error: new Error('Supabase is not configured') }),
  },
  from: () => ({
    select: () => ({
      eq: () => ({
        single: () => Promise.resolve({ data: null, error: null }),
      }),
    }),
    insert: () => ({
      select: () => ({
        single: () => Promise.resolve({ data: null, error: null }),
      }),
    }),
    update: () => ({
      eq: () => Promise.resolve({ error: null }),
    }),
    delete: () => ({
      eq: () => Promise.resolve({ error: null }),
    }),
  }),
};