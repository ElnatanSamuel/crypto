import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
}

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName?: string) => Promise<{ error?: string }>;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  token: null,
  loading: true,
  signUp: async () => ({}),
  signIn: async () => ({}),
  signOut: async () => {},
  refreshProfile: async () => {},
});

const TOKEN_KEY = '@crypto_agent_token';
const USER_KEY = '@crypto_agent_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  async function loadStoredAuth() {
    try {
      const [storedToken, storedUser] = await Promise.all([
        AsyncStorage.getItem(TOKEN_KEY),
        AsyncStorage.getItem(USER_KEY),
      ]);

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));

        // Verify token is still valid
        const { data } = await supabase.auth.getUser(storedToken);
        if (!data.user) {
          await clearAuth();
        }
      }
    } catch {
      await clearAuth();
    } finally {
      setLoading(false);
    }
  }

  async function saveAuth(tokenStr: string, userData: User) {
    setToken(tokenStr);
    setUser(userData);
    await Promise.all([
      AsyncStorage.setItem(TOKEN_KEY, tokenStr),
      AsyncStorage.setItem(USER_KEY, JSON.stringify(userData)),
    ]);
  }

  async function clearAuth() {
    setToken(null);
    setUser(null);
    await Promise.all([
      AsyncStorage.removeItem(TOKEN_KEY),
      AsyncStorage.removeItem(USER_KEY),
    ]);
  }

  const signUp = useCallback(async (email: string, password: string, fullName?: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName || '' },
        },
      });

      if (error) return { error: error.message };

      if (data.session && data.user) {
        await saveAuth(data.session.access_token, {
          id: data.user.id,
          email: data.user.email || '',
          full_name: fullName,
        });
      }

      return {};
    } catch (err: any) {
      return { error: err.message || 'Sign up failed' };
    }
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) return { error: error.message };

      if (data.session && data.user) {
        await saveAuth(data.session.access_token, {
          id: data.user.id,
          email: data.user.email || '',
        });
      }

      return {};
    } catch (err: any) {
      return { error: err.message || 'Sign in failed' };
    }
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    await clearAuth();
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!token) return;
    try {
      const { data } = await supabase.auth.getUser(token);
      if (data.user) {
        const updatedUser: User = {
          id: data.user.id,
          email: data.user.email || '',
          full_name: data.user.user_metadata?.full_name,
        };
        setUser(updatedUser);
        await AsyncStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
      }
    } catch {}
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, token, loading, signUp, signIn, signOut, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
