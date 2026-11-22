import { api } from './api';
import type { DesktopShortcut } from '../types';

export const desktopService = {
  async getShortcuts(): Promise<{ principal: DesktopShortcut[]; personal: DesktopShortcut[]; isAdmin: boolean }> {
    const res = await api.get('/shortcuts');
    return res.data;
  },

  async createShortcut(payload: Partial<DesktopShortcut>): Promise<{ success: boolean; shortcut: DesktopShortcut }> {
    const res = await api.post('/shortcuts', payload);
    return res.data;
  },

  async updateShortcut(id: number, payload: Partial<DesktopShortcut>): Promise<{ success: boolean; shortcut: DesktopShortcut }> {
    const res = await api.put(`/shortcuts/${id}`, payload);
    return res.data;
  },

  async deleteShortcut(id: number): Promise<{ success: boolean }> {
    const res = await api.delete(`/shortcuts/${id}`);
    return res.data;
  },

  async fetchFavicon(targetUrl: string): Promise<{ success: boolean; faviconUrl: string }> {
    const res = await api.get('/shortcuts/favicon', { params: { url: targetUrl } });
    return res.data;
  },
};
