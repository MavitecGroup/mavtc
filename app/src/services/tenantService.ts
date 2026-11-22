import { api } from './api';
import type { Tenant } from '../types';

export const tenantService = {
  async getTenants(): Promise<{ success: boolean; tenants: Tenant[] }> {
    const res = await api.get('/tenants');
    return res.data;
  },

  async createTenant(payload: Partial<Tenant>): Promise<{ success: boolean; tenant: Tenant }> {
    const res = await api.post('/tenants', payload);
    return res.data;
  },

  async updateTenant(id: string, payload: Partial<Tenant>): Promise<{ success: boolean; tenant: Tenant }> {
    const res = await api.put(`/tenants/${id}`, payload);
    return res.data;
  },
};
