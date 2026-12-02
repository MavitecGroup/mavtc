export interface Tenant {
  id: string;
  name: string;
  slug: string;
  logo_url?: string | null;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface User {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  role: 'SUPER_ADMIN' | 'TENANT_ADMIN' | 'MEMBER' | 'VIEWER' | string;
  position?: string | null;
  phone?: string | null;
  is_active?: boolean;
  avatarUrl?: string | null;
  tenantName?: string;
  tenantSlug?: string;
  totpEnabled?: boolean;
}

export interface Profile {
  id: string;
  tenant_id?: string | null;
  nome: string;
  descricao?: string | null;
  cor: string;
  icone: string;
  is_default: boolean;
  permissions: Record<string, boolean>;
  created_at?: string;
  updated_at?: string;
}

export interface TabGroupItem {
  nome?: string;
  url: string;
  shortcutId?: number;
}

export interface DesktopShortcut {
  id: number;
  tenant_id: string;
  user_id?: string | null;
  nome: string;
  descricao?: string | null;
  url: string;
  urls?: TabGroupItem[];
  tipo: 'external' | 'same_tab' | 'new_window' | 'tab_group' | 'internal' | 'internal_gestor' | 'internal_noc';
  icone: string;
  cor_fundo: string;
  grupo?: string;
  categoria: string;
  ordem: number;
  is_principal: boolean;
  ativo: boolean;
  has_personal_credential?: boolean;
  has_shared_credential?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ShortcutCredential {
  id: string;
  scope: 'personal' | 'shared';
  userId?: string | null;
  login: string;
  password: string;
  extraCode?: string;
  comments: string;
  totpSecret?: string;
  totpCode?: string;
  totpRemainingSeconds?: number;
  updatedAt?: string;
}

export interface ShortcutCredentialsResponse {
  success: boolean;
  shortcut: {
    id: number;
    nome: string;
    url: string;
    is_principal: boolean;
  };
  personal: ShortcutCredential | null;
  shared: ShortcutCredential | null;
  permissions: {
    canEditPersonal: boolean;
    canEditShared: boolean;
    canManageUsers: boolean;
    isViewer: boolean;
  };
}

export interface CredentialAuditLog {
  id: string;
  shortcut_id: number | null;
  shortcut_name?: string | null;
  action: 'VIEW' | 'COPY_PASSWORD' | 'COPY_LOGIN' | 'CREATE' | 'UPDATE' | 'DELETE' | string;
  scope: 'personal' | 'shared';
  ip_address?: string | null;
  actor_name?: string | null;
  actor_email?: string | null;
  target_name?: string | null;
  target_email?: string | null;
  created_at: string;
}

export interface WorkspaceAppearanceSettings {
  headerTheme: 'cyan_neon' | 'purple_cyber' | 'emerald_tech' | 'slate_dark';
  backgroundStyle: 'obsidian' | 'deep_blue' | 'purple_aurora' | 'emerald_matrix' | 'slate_pro' | 'clean_light';
  customLogoUrl: string;
  gridColumns: 'auto' | 4 | 5 | 6 | 7 | 8;
  shortcutSize: 'sm' | 'md' | 'lg';
  showShortcutNames: boolean;
}

export const DEFAULT_APPEANCE: WorkspaceAppearanceSettings = {
  headerTheme: 'cyan_neon',
  backgroundStyle: 'obsidian',
  customLogoUrl: '',
  gridColumns: 'auto',
  shortcutSize: 'md',
  showShortcutNames: true,
};

export type SectorAccessMap = Record<string, string[]>;
