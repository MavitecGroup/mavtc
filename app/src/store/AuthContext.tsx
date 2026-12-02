import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from '../types';
import { authService } from '../services/authService';
import { desktopService } from '../services/desktopService';
import { toast } from 'sonner';

const EXT_SYNC_TOKEN_KEY = 'mavtc_session_token_bridge';

interface LoginResult {
  requires2FA?: boolean;
  message?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  sessionToken: string | null;
  login: (email: string, password: string, totpCode?: string) => Promise<LoginResult>;
  register: (name: string, email: string, password: string, workspaceName?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  isAdmin: boolean;
  isSuperAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [sessionToken, setSessionToken] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem(EXT_SYNC_TOKEN_KEY);
    } catch {
      return null;
    }
  });

  const refreshUser = useCallback(async () => {
    try {
      const res = await authService.me();
      if (res && res.user) {
        setUser(res.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    refreshUser().finally(() => setLoading(false));
  }, [refreshUser]);

  const persistBridgeToken = (token?: string) => {
    if (!token) return;
    setSessionToken(token);
    try {
      sessionStorage.setItem(EXT_SYNC_TOKEN_KEY, token);
    } catch {}
  };

  const login = async (email: string, password: string, totpCode?: string): Promise<LoginResult> => {
    const res = await authService.login(email, password, totpCode);
    if (res.requires2FA) {
      return { requires2FA: true, message: res.message };
    }
    if (res.user) {
      setUser(res.user);
      persistBridgeToken(res.token);
      const isUserAdmin = res.user.role === 'SUPER_ADMIN' || res.user.role === 'TENANT_ADMIN';
      try {
        const migrated = await desktopService.migrateGuestShortcutsToAccount(isUserAdmin);
        if (migrated > 0) {
          toast.success(`${migrated} atalho(s) locais migrados para a sua conta!`);
        }
      } catch {}
    }
    return {};
  };

  const register = async (name: string, email: string, password: string, workspaceName?: string) => {
    const res = await authService.register(name, email, password, workspaceName);
    if (res.user) {
      setUser(res.user);
      persistBridgeToken(res.token);
      const isUserAdmin = res.user.role === 'SUPER_ADMIN' || res.user.role === 'TENANT_ADMIN';
      try {
        const migrated = await desktopService.migrateGuestShortcutsToAccount(isUserAdmin);
        if (migrated > 0) {
          toast.success(`${migrated} atalho(s) locais migrados para a sua conta!`);
        }
      } catch {}
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch {}
    setUser(null);
    setSessionToken(null);
    try {
      sessionStorage.removeItem(EXT_SYNC_TOKEN_KEY);
    } catch {}
    window.location.href = '/';
  };

  const isSuperAdmin = user?.role === 'SUPER_ADMIN';
  const isAdmin = isSuperAdmin || user?.role === 'TENANT_ADMIN';

  return (
    <AuthContext.Provider
      value={{ user, loading, sessionToken, login, register, logout, refreshUser, isAdmin, isSuperAdmin }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
