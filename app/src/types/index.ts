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

export interface DesktopShortcut {
  id: number;
  tenant_id: string;
  user_id?: string | null;
  nome: string;
  descricao?: string | null;
  url: string;
  tipo: 'external' | 'internal';
  icone: string;
  cor_fundo: string;
  categoria: string;
  ordem: number;
  is_principal: boolean;
  ativo: boolean;
  created_at?: string;
  updated_at?: string;
}
