import { api } from './api';
import type {
  CredentialAuditLog,
  ShortcutCredential,
  ShortcutCredentialsResponse,
} from '../types';

export const credentialService = {
  async getByShortcut(
    shortcutId: number,
    targetUserId?: string
  ): Promise<ShortcutCredentialsResponse> {
    const res = await api.get(`/credentials/shortcut/${shortcutId}`, {
      params: targetUserId ? { targetUserId } : undefined,
    });
    return res.data;
  },

  async saveForShortcut(
    shortcutId: number,
    payload: {
      scope: 'personal' | 'shared';
      targetUserId?: string;
      login: string;
      password: string;
      extraCode?: string;
      totpSecret?: string;
      comments: string;
    }
  ): Promise<{ success: boolean; credential: ShortcutCredential }> {
    const res = await api.put(`/credentials/shortcut/${shortcutId}`, payload);
    return res.data;
  },

  async deleteForShortcut(
    shortcutId: number,
    params: { scope: 'personal' | 'shared'; targetUserId?: string }
  ): Promise<{ success: boolean }> {
    const res = await api.delete(`/credentials/shortcut/${shortcutId}`, { params });
    return res.data;
  },

  async logCopy(payload: {
    shortcutId: number;
    scope: 'personal' | 'shared';
    field: 'login' | 'password';
    targetUserId?: string;
  }): Promise<void> {
    try {
      await api.post('/credentials/audit-copy', payload);
    } catch {
      // falha de auditoria não deve bloquear cópia local
    }
  },

  async getAuditLogs(shortcutId?: number): Promise<{ success: boolean; logs: CredentialAuditLog[] }> {
    const res = await api.get('/credentials/audit', {
      params: shortcutId ? { shortcutId, limit: 50 } : { limit: 100 },
    });
    return res.data;
  },
};
