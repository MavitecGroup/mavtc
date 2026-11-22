import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '../types';
import { authService } from '../services/authService';
import { desktopService } from '../services/desktopService';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, workspaceName?: string) => Promise<void>;
  logout: () => Promise<void>;
  isAdmin: boolean;
  isSuperAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await authService.me();
        if (res && res.user) {
          setUser(res.user);
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await authService.login(email, password);
    if (res.user) {
      setUser(res.user);
      const isUserAdmin = res.user.role === 'SUPER_ADMIN' || res.user.role === 'TENANT_ADMIN';
      try {
        const migrated = await desktopService.migrateGuestShortcutsToAccount(isUserAdmin);
        if (migrated > 0) {
          toast.success(`${migrated} atalho(s) locais migrados para a sua conta!`);
        }
      } catch {
        // não bloqueia o login caso a migração falhe
      }
    }
  };

  const register = async (name: string, email: string, password: string, workspaceName?: string) => {
    const res = await authService.register(name, email, password, workspaceName);
    if (res.user) {
      setUser(res.user);
      const isUserAdmin = res.user.role === 'SUPER_ADMIN' || res.user.role === 'TENANT_ADMIN';
      try {
        const migrated = await desktopService.migrateGuestShortcutsToAccount(isUserAdmin);
        if (migrated > 0) {
          toast.success(`${migrated} atalho(s) locais migrados para a sua conta!`);
        }
      } catch {
        // não bloqueia o cadastro caso a migração falhe
      }
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      // ignore if session already expired
    }
    setUser(null);
    window.location.href = '/';
  };

  const isSuperAdmin = user?.role === 'SUPER_ADMIN';
  const isAdmin = isSuperAdmin || user?.role === 'TENANT_ADMIN';

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin, isSuperAdmin }}>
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
