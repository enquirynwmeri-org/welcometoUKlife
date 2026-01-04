import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Platform } from 'react-native';
import Constants from 'expo-constants';

// Get the API URL based on platform
const getApiUrl = () => {
  if (Platform.OS === 'web') {
    return ''; // Web uses proxy
  }
  // For mobile, use the environment variable or fallback
  const backendUrl = Constants.expoConfig?.extra?.backendUrl || 
                     process.env.EXPO_PUBLIC_BACKEND_URL || 
                     '';
  return backendUrl;
};

const API_URL = getApiUrl();

interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
  auth_provider: string;
  favorites: string[];
  checklist_progress: Record<string, boolean>;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  googleLogin: (idToken: string, email: string, name: string, picture?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateFavorites: (itemId: string, action: 'add' | 'remove') => Promise<void>;
  updateChecklist: (itemId: string, completed: boolean) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('auth_token');
      if (storedToken) {
        setToken(storedToken);
        await fetchUser(storedToken);
      }
    } catch (error) {
      console.error('Error loading auth:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUser = async (authToken: string) => {
    try {
      const response = await axios.get(`${API_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user:', error);
      await logout();
    }
  };

  const login = async (email: string, password: string) => {
    console.log('Attempting login to:', `${API_URL}/api/auth/login`);
    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password,
      });
      console.log('Login successful');
      const { access_token, user: userData } = response.data;
      await AsyncStorage.setItem('auth_token', access_token);
      setToken(access_token);
      setUser(userData);
    } catch (error: any) {
      console.error('Login error:', error.message);
      console.error('Login error response:', error.response?.data);
      throw error;
    }
  };

  const register = async (email: string, password: string, name: string) => {
    console.log('Attempting register to:', `${API_URL}/api/auth/register`);
    try {
      const response = await axios.post(`${API_URL}/api/auth/register`, {
        email,
        password,
        name,
      });
      console.log('Registration successful');
      const { access_token, user: userData } = response.data;
      await AsyncStorage.setItem('auth_token', access_token);
      setToken(access_token);
      setUser(userData);
    } catch (error: any) {
      console.error('Register error:', error.message);
      console.error('Register error response:', error.response?.data);
      throw error;
    }
  };

  const googleLogin = async (idToken: string, email: string, name: string, picture?: string) => {
    const response = await axios.post(`${API_URL}/api/auth/google`, {
      id_token: idToken,
      email,
      name,
      picture,
    });
    const { access_token, user: userData } = response.data;
    await AsyncStorage.setItem('auth_token', access_token);
    setToken(access_token);
    setUser(userData);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('auth_token');
    setToken(null);
    setUser(null);
  };

  const updateFavorites = async (itemId: string, action: 'add' | 'remove') => {
    if (!token) return;
    try {
      const response = await axios.post(
        `${API_URL}/api/user/favorites`,
        { item_id: itemId, action },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser((prev) => prev ? { ...prev, favorites: response.data.favorites } : null);
    } catch (error) {
      console.error('Error updating favorites:', error);
    }
  };

  const updateChecklist = async (itemId: string, completed: boolean) => {
    if (!token) return;
    try {
      const response = await axios.post(
        `${API_URL}/api/user/checklist`,
        { item_id: itemId, completed },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser((prev) => prev ? { ...prev, checklist_progress: response.data.checklist_progress } : null);
    } catch (error) {
      console.error('Error updating checklist:', error);
    }
  };

  const refreshUser = async () => {
    if (token) {
      await fetchUser(token);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        register,
        googleLogin,
        logout,
        updateFavorites,
        updateChecklist,
        refreshUser,
      }}
    >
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
