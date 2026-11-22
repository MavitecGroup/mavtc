import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Tenant } from '../types';
import { tenantService } from '../services/tenantService';
import { useAuth } from './AuthContext';

interface TenantContextType {
  tenants: Tenant[];
  activeTenant: Tenant | null;
  setActiveTenant: (tenant: Tenant) => void;
  loading: boolean;
  refreshTenants: () => Promise<void>;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export function TenantProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [activeTenant, setActiveTenantState] = useState<Tenant | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchTenants = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const res = await tenantService.getTenants();
      const list = res.tenants || [];
      setTenants(list);

      const savedTenantId = localStorage.getItem('openhub_active_tenant_id');
      const found = list.find((t) => t.id === savedTenantId);
      if (found) {
        setActiveTenantState(found);
      } else if (list.length > 0) {
        setActiveTenantState(list[0]);
        localStorage.setItem('openhub_active_tenant_id', list[0].id);
      }
    } catch (e) {
      console.error('[TenantContext] Erro ao buscar tenants', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTenants();
  }, [user]);

  const setActiveTenant = (t: Tenant) => {
    setActiveTenantState(t);
    localStorage.setItem('openhub_active_tenant_id', t.id);
    // Recarrega dados com o novo contexto
    window.location.reload();
  };

  return (
    <TenantContext.Provider
      value={{
        tenants,
        activeTenant,
        setActiveTenant,
        loading,
        refreshTenants: fetchTenants,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
}
