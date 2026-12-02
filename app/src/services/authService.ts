import { api } from './api';
import type { User } from '../types';

export const authService = {
  async register(
    name: string,
    email: string,
    password: string,
    workspaceName?: string
  ): Promise<{ success: boolean; user: User; token?: string }> {
    const res = await api.post('/auth/register', { name, email, password, workspaceName });
    return res.data;
  },

  async login(
    email: string,
    password: string,
    totpCode?: string
  ): Promise<{ success: boolean; user?: User; token?: string; requires2FA?: boolean; message?: string }> {
    const res = await api.post('/auth/login', { email, password, ...(totpCode ? { totpCode } : {}) });
    return res.data;
  },

  async me(): Promise<{ success: boolean; user: User }> {
    const res = await api.get('/auth/me');
    return res.data;
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout');
  },

  async setup2FA(): Promise<{ success: boolean; secret: string; otpauthUri: string }> {
    const res = await api.post('/auth/2fa/setup');
    return res.data;
  },

  async verify2FA(code: string): Promise<{ success: boolean; totpEnabled: boolean }> {
    const res = await api.post('/auth/2fa/verify', { code });
    return res.data;
  },

  async disable2FA(password: string): Promise<{ success: boolean; totpEnabled: boolean }> {
    const res = await api.post('/auth/2fa/disable', { password });
    return res.data;
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    const res = await api.post('/auth/change-password', { currentPassword, newPassword });
    return res.data;
  },

  async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    const res = await api.post('/auth/forgot-password', { email });
    return res.data;
  },

  async resetPassword(token: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    const res = await api.post('/auth/reset-password', { token, newPassword });
    return res.data;
  },
};
