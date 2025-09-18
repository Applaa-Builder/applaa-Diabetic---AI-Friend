import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert, Platform } from 'react-native';
import db, { 
  generateUUID, 
  SQLTransaction, 
  SQLResultSet, 
  SQLError 
} from '@/lib/database';

type UserProfile = {
  id: string;
  name: string;
  email?: string;
  diabetes_type?: string;
  isPremium?: boolean;
};

type AuthContextType = {
  user: UserProfile | null;
  isLoading: boolean;
  isAnonymous: boolean;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  requestMoreAIMessages: (email: string, requestedCount: number, budget: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithApple: () => Promise<void>;
  promptSignUp: (feature?: string) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnonymous, setIsAnonymous] = useState(false);

  useEffect(() => {
    // Check if user profile exists
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
        } else {
          // Create a default user profile for offline use
          createDefaultUser();
        }
      } catch (error) {
        console.error('Failed to load user from storage', error);
        createDefaultUser();
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const createDefaultUser = async () => {
    try {
      const defaultUser: UserProfile = {
        id: generateUUID(),
        name: 'User',
      };
      
      setUser(defaultUser);
      await AsyncStorage.setItem('user', JSON.stringify(defaultUser));
      
      if (Platform.OS !== 'web') {
        // Save to SQLite
        db.transaction((tx: SQLTransaction) => {
          tx.executeSql(
            'INSERT INTO users (id, name, created_at) VALUES (?, ?, ?)',
            [defaultUser.id, defaultUser.name, new Date().toISOString()],
            (_: SQLTransaction, result: SQLResultSet) => {
              console.log('Default user created in database');
            },
            (_: SQLTransaction, error: SQLError) => {
              console.error('Error creating default user:', error);
              return false;
            }
          );
        });
      }
    } catch (error) {
      console.error('Failed to create default user', error);
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    try {
      if (!user) throw new Error('User profile not found');
      
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      
      if (Platform.OS !== 'web') {
        // Update the profile in SQLite
        db.transaction((tx: SQLTransaction) => {
          tx.executeSql(
            'UPDATE users SET name = ?, diabetes_type = ?, updated_at = ? WHERE id = ?',
            [
              updatedUser.name,
              updatedUser.diabetes_type || null,
              new Date().toISOString(),
              user.id
            ],
            (_: SQLTransaction, result: SQLResultSet) => {
              console.log('User profile updated in database');
            },
            (_: SQLTransaction, error: SQLError) => {
              console.error('Error updating profile:', error);
              return false;
            }
          );
        });
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    }
  };

  const requestMoreAIMessages = async (email: string, requestedCount: number, budget: string) => {
    // In a real app, this would send an email or API request
    // For now, we'll just show a success message
    Alert.alert(
      "Request Submitted",
      "Thank you for your interest! We've received your request for more AI messages. Our team will contact you soon.",
      [{ text: "OK" }]
    );
    
    // Save the email for future contact
    if (user) {
      updateProfile({ email });
    }
    
    console.log(`Request for more AI messages: Email: ${email}, Count: ${requestedCount}, Budget: ${budget}`);
  };

  const signIn = async (email: string, password: string) => {
    // Mock sign in - in a real app, this would authenticate with a server
    Alert.alert("Sign In", "Mock sign in functionality - would authenticate with server");
  };

  const signUp = async (email: string, password: string, name: string) => {
    // Mock sign up - in a real app, this would create a new account
    Alert.alert("Sign Up", "Mock sign up functionality - would create new account");
  };

  const signInWithGoogle = async () => {
    // Mock Google sign in
    Alert.alert("Google Sign In", "Mock Google sign in functionality");
  };

  const signInWithApple = async () => {
    // Mock Apple sign in
    Alert.alert("Apple Sign In", "Mock Apple sign in functionality");
  };

  const promptSignUp = (feature?: string) => {
    // Mock prompt sign up
    const message = feature 
      ? `Sign up to access ${feature} features!`
      : "Sign up to access all features!";
    Alert.alert("Sign Up Required", message);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading,
      isAnonymous,
      updateProfile,
      requestMoreAIMessages,
      signIn,
      signUp,
      signInWithGoogle,
      signInWithApple,
      promptSignUp
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}