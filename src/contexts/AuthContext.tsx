import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@/types/api.types';
import { getStorageItem, setStorageItem, removeStorageItem } from '@/utils/helpers';
import { AUTH_TOKEN_KEY, USER_KEY, REFRESH_TOKEN_KEY } from '@/utils/constants';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string, refreshToken?: string) => void;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = getStorageItem(USER_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState<string | null>(() => {
    return getStorageItem(AUTH_TOKEN_KEY);
  });

  useEffect(() => {
    if (user && token) {
      setStorageItem(USER_KEY, JSON.stringify(user));
      setStorageItem(AUTH_TOKEN_KEY, token);
    }
  }, [user, token]);

  const login = (userData: User, authToken: string, refreshToken?: string) => {
    setUser(userData);
    setToken(authToken);
    setStorageItem(USER_KEY, JSON.stringify(userData));
    setStorageItem(AUTH_TOKEN_KEY, authToken);
    if (refreshToken) {
      setStorageItem(REFRESH_TOKEN_KEY, refreshToken);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    removeStorageItem(USER_KEY);
    removeStorageItem(AUTH_TOKEN_KEY);
    removeStorageItem(REFRESH_TOKEN_KEY);
  };

  const updateUser = (userData: User) => {
    setUser(userData);
    setStorageItem(USER_KEY, JSON.stringify(userData));
  };

  const value: AuthContextValue = {
    user,
    token,
    isAuthenticated: !!user && !!token,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

