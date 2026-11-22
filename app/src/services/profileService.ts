import { api } from './api';
import type { Profile } from '../types';

export const profileService = {
  async getProfiles(): Promise<{ success: boolean; profiles: Profile[] }> {
    const res = await api.get('/profiles');
    return res.data;
  },

  async createProfile(payload: Partial<Profile>): Promise<{ success: boolean; profile: Profile }> {
    const res = await api.post('/profiles', payload);
    return res.data;
  },

  async updateProfile(id: string, payload: Partial<Profile>): Promise<{ success: boolean; profile: Profile }> {
    const res = await api.put(`/profiles/${id}`, payload);
    return res.data;
  },

  async deleteProfile(id: string): Promise<{ success: boolean }> {
    const res = await api.delete(`/profiles/${id}`);
    return res.data;
  },
};
