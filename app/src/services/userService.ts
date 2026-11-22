import { api } from './api';
import type { User } from '../types';

export const userService = {
  async getUsers(): Promise<{ success: boolean; users: User[] }> {
    const res = await api.get('/users');
    return res.data;
  },

  async createUser(payload: Partial<User> & { password?: string }): Promise<{ success: boolean; user: User }> {
    const res = await api.post('/users', payload);
    return res.data;
  },

  async updateUser(id: string, payload: Partial<User> & { password?: string }): Promise<{ success: boolean; user: User }> {
    const res = await api.put(`/users/${id}`, payload);
    return res.data;
  },

  async deleteUser(id: string): Promise<{ success: boolean }> {
    const res = await api.delete(`/users/${id}`);
    return res.data;
  },
};
