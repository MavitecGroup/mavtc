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

  async login(email: string, password: string): Promise<{ success: boolean; user: User; token?: string }> {
    const res = await api.post('/auth/login', { email, password });
    return res.data;
  },

  async me(): Promise<{ success: boolean; user: User }> {
    const res = await api.get('/auth/me');
    return res.data;
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout');
  },
};
