import { api } from './api';
import type { DesktopShortcut } from '../types';
export type { DesktopShortcut };

const LOCAL_STORAGE_KEY = 'mavtc_guest_shortcuts_v1';

function readLocalShortcuts(): DesktopShortcut[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalShortcuts(items: DesktopShortcut[]): void {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
}

function nextLocalId(items: DesktopShortcut[]): number {
  const maxId = items.reduce((max, item) => (item.id > max ? item.id : max), 0);
  return Math.max(Date.now(), maxId + 1);
}

export const desktopService = {
  async getShortcuts(authenticated = true): Promise<{ principal: DesktopShortcut[]; personal: DesktopShortcut[]; isAdmin: boolean }> {
    if (!authenticated) {
      const all = readLocalShortcuts().filter((s) => s.ativo !== false);
      return {
        principal: all.filter((s) => s.is_principal),
        personal: all.filter((s) => !s.is_principal),
        isAdmin: true,
      };
    }
    const res = await api.get('/shortcuts');
    return res.data;
  },

  async createShortcut(
    payload: Partial<DesktopShortcut>,
    authenticated = true
  ): Promise<{ success: boolean; shortcut: DesktopShortcut }> {
    if (!authenticated) {
      const all = readLocalShortcuts();
      let icone = payload.icone || 'globe';
      if (icone === 'globe' && payload.url) {
        try {
          const fav = await desktopService.fetchFavicon(payload.url);
          if (fav?.faviconUrl) icone = fav.faviconUrl;
        } catch {
          // fallback silencioso para globe
        }
      }

      const newShortcut: DesktopShortcut = {
        id: nextLocalId(all),
        tenant_id: 'local',
        user_id: null,
        nome: payload.nome || 'Sem nome',
        descricao: payload.descricao || null,
        url: payload.url || '',
        tipo: payload.tipo || 'external',
        icone,
        cor_fundo: payload.cor_fundo || '#0284c7',
        grupo: payload.grupo || 'Geral',
        categoria: payload.categoria || 'Geral',
        ordem: all.length + 1,
        is_principal: Boolean(payload.is_principal),
        ativo: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      writeLocalShortcuts([...all, newShortcut]);
      return { success: true, shortcut: newShortcut };
    }

    const res = await api.post('/shortcuts', payload);
    return res.data;
  },

  async updateShortcut(
    id: number,
    payload: Partial<DesktopShortcut>,
    authenticated = true
  ): Promise<{ success: boolean; shortcut: DesktopShortcut }> {
    if (!authenticated) {
      const all = readLocalShortcuts();
      let updated: DesktopShortcut | null = null;
      const next = all.map((item) => {
        if (item.id !== id) return item;
        updated = {
          ...item,
          ...payload,
          updated_at: new Date().toISOString(),
        };
        return updated;
      });
      if (!updated) {
        throw new Error('Atalho local não encontrado');
      }
      writeLocalShortcuts(next);
      return { success: true, shortcut: updated };
    }

    const res = await api.put(`/shortcuts/${id}`, payload);
    return res.data;
  },

  async deleteShortcut(id: number, authenticated = true): Promise<{ success: boolean }> {
    if (!authenticated) {
      const all = readLocalShortcuts();
      writeLocalShortcuts(all.filter((item) => item.id !== id));
      return { success: true };
    }

    const res = await api.delete(`/shortcuts/${id}`);
    return res.data;
  },

  async fetchFavicon(targetUrl: string): Promise<{ success: boolean; faviconUrl: string }> {
    const res = await api.get('/shortcuts/favicon', { params: { url: targetUrl } });
    return res.data;
  },

  async reorderShortcuts(
    items: Array<{ id: number; ordem: number }>,
    authenticated = true
  ): Promise<{ success: boolean }> {
    if (!authenticated) {
      const orderMap = new Map(items.map((i) => [i.id, i.ordem]));
      const all = readLocalShortcuts().map((item) =>
        orderMap.has(item.id) ? { ...item, ordem: orderMap.get(item.id)! } : item
      );
      all.sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));
      writeLocalShortcuts(all);
      return { success: true };
    }
    const res = await api.put('/shortcuts/reorder', { items });
    return res.data;
  },

  async refreshFaviconsBatch(
    scope: 'personal' | 'principal' | 'all' = 'personal'
  ): Promise<{ success: boolean; totalChecked: number; updatedCount: number }> {
    const res = await api.post('/shortcuts/refresh-favicons', { scope });
    return res.data;
  },

  async importShortcuts(
    items: Array<{ nome: string; url: string; grupo?: string; categoria?: string; icone?: string }>,
    isPrincipal: boolean,
    authenticated = true
  ): Promise<{ success: boolean; count: number; shortcuts: DesktopShortcut[] }> {
    if (!authenticated) {
      const all = readLocalShortcuts();
      let baseId = nextLocalId(all);
      let ordem = all.length + 1;
      const now = new Date().toISOString();

      const created: DesktopShortcut[] = items
        .filter((item) => item.url && (item.url.startsWith('http://') || item.url.startsWith('https://')))
        .map((item) => {
          let icone = item.icone || 'globe';
          if (icone === 'globe') {
            try {
              const host = new URL(item.url).hostname;
              icone = `https://www.google.com/s2/favicons?domain=${host}&sz=128`;
            } catch {
              icone = 'globe';
            }
          }
          return {
            id: baseId++,
            tenant_id: 'local',
            user_id: null,
            nome: (item.nome || '').trim().slice(0, 128),
            descricao: null,
            url: item.url,
            tipo: 'external',
            icone,
            cor_fundo: '#0284c7',
            grupo: (item.grupo || 'Geral').slice(0, 64),
            categoria: (item.categoria || 'Chrome').slice(0, 64),
            ordem: ordem++,
            is_principal: isPrincipal,
            ativo: true,
            created_at: now,
            updated_at: now,
          };
        });

      writeLocalShortcuts([...all, ...created]);
      return { success: true, count: created.length, shortcuts: created };
    }

    const res = await api.post('/shortcuts/import', { items, is_principal: isPrincipal });
    return res.data;
  },

  async migrateGuestShortcutsToAccount(isAdmin: boolean): Promise<number> {
    const guestItems = readLocalShortcuts().filter((s) => s.ativo !== false);
    if (guestItems.length === 0) return 0;

    const toPayload = (list: DesktopShortcut[]) =>
      list.map((s) => ({
        nome: s.nome,
        url: s.url,
        grupo: s.grupo || 'Geral',
        categoria: s.categoria || 'Geral',
        icone: s.icone || 'globe',
      }));

    const principalList = guestItems.filter((s) => s.is_principal);
    const personalList = guestItems.filter((s) => !s.is_principal);

    let total = 0;
    if (principalList.length > 0) {
      const res = await api.post('/shortcuts/import', {
        items: toPayload(principalList),
        is_principal: isAdmin,
      });
      total += res.data?.count || principalList.length;
    }

    if (personalList.length > 0) {
      const res = await api.post('/shortcuts/import', {
        items: toPayload(personalList),
        is_principal: false,
      });
      total += res.data?.count || personalList.length;
    }

    localStorage.removeItem(LOCAL_STORAGE_KEY);
    return total;
  },

  async trackClick(id: number): Promise<void> {
    try {
      await api.post(`/shortcuts/${id}/click`);
    } catch {
      // silent telemetry failure
    }
  },

  async getAnalytics(): Promise<{
    summary: { total_shortcuts: number; total_clicks: number; corporate_shortcuts: number };
    topShortcuts: Array<{
      id: number;
      nome: string;
      url: string;
      grupo: string;
      categoria: string;
      is_principal: boolean;
      click_count: number;
      last_clicked_at: string | null;
    }>;
    unusedCorporate: Array<{
      id: number;
      nome: string;
      url: string;
      grupo: string;
      categoria: string;
    }>;
  }> {
    const res = await api.get('/shortcuts/analytics');
    return res.data;
  },

  async checkLinkHealth(id: number): Promise<{ ok: boolean; status: number; error?: string; message?: string }> {
    const res = await api.post(`/shortcuts/${id}/check-health`);
    return res.data;
  },

  async createSuggestion(payload: {
    nome: string;
    url: string;
    descricao?: string;
    grupo?: string;
    categoria?: string;
  }): Promise<{ success: boolean }> {
    const res = await api.post('/shortcuts/suggestions', payload);
    return res.data;
  },

  async listSuggestions(): Promise<{
    suggestions: Array<{
      id: number;
      user_name: string | null;
      nome: string;
      url: string;
      descricao: string | null;
      grupo: string;
      categoria: string;
      created_at: string;
    }>;
  }> {
    const res = await api.get('/shortcuts/suggestions');
    return res.data;
  },

  async approveSuggestion(id: number): Promise<{ success: boolean }> {
    const res = await api.post(`/shortcuts/suggestions/${id}/approve`);
    return res.data;
  },

  async rejectSuggestion(id: number): Promise<{ success: boolean }> {
    const res = await api.post(`/shortcuts/suggestions/${id}/reject`);
    return res.data;
  },
};
