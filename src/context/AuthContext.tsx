'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type { User } from '@/lib/types';
import { mockUser, mockMember, mockAdmin } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isMember: boolean;
  isAdmin: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(mockUser);

  const login = useCallback(async (username: string, _pwd: string): Promise<boolean> => {
    // 模拟登录：根据用户名返回不同的 mock 用户
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (username === 'admin') {
      setUser(mockAdmin);
      return true;
    }
    if (username === 'member') {
      setUser(mockMember);
      return true;
    }

    // 默认以普通用户身份登录
    setUser({
      ...mockUser,
      username: username || mockUser.username,
    });
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      isLoggedIn: user !== null,
      isMember: user?.role === 'member',
      isAdmin: user?.role === 'admin',
      login,
      logout,
    }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;