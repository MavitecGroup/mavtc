import React, { useMemo, useRef, useState } from 'react';
import {
  X,
  Settings,
  Plus,
  Upload,
  Compass,
  ChevronRight,
  Palette,
  LayoutGrid,
  FolderTree,
  Users,
  Shield,
  Building2,
  Pencil,
  Trash2,
  Check,
  Image as ImageIcon,
  RotateCcw,
  ExternalLink,
  Lock,
  Sun,
  Moon,
  Globe,
  Sparkles,
  Download,
  KeyRound,
  CheckCircle2,
  RefreshCw,
  FileJson,
  Copy,
  ShieldCheck,
  BarChart3,
  Megaphone,
} from 'lucide-react';
import { listenExtensionPresence } from '../utils/extensionBridge';
import { toast } from 'sonner';
import type {
  DesktopShortcut,
  WorkspaceAppearanceSettings,
  SectorAccessMap,
} from '../types';
import { useTheme } from '../store/ThemeContext';
import { useAuth } from '../store/AuthContext';
import { desktopService } from '../services/desktopService';
import { tenantService } from '../services/tenantService';
import { credentialService } from '../services/credentialService';
import { authService } from '../services/authService';
import { api } from '../services/api';
import { AdaptiveLogo } from './shared/AdaptiveLogo';

const ROLES_LIST = [
  { id: 'SUPER_ADMIN', label: 'Super Admin' },
  { id: 'TENANT_ADMIN', label: 'Admin Empresa' },
  { id: 'MEMBER', label: 'Operador' },
  { id: 'VIEWER', label: 'Visualizador' },
];

interface WorkspaceSettingsModalProps {
  open: boolean;
  onClose: () => void;
  activeTab: 'principal' | 'pessoal';
  canEditPrincipal: boolean;
  isAuthenticated: boolean;
  isSuperAdmin: boolean;
  shortcuts: DesktopShortcut[];
  appearance: WorkspaceAppearanceSettings;
  onChangeAppearance: (next: WorkspaceAppearanceSettings) => void;
  sectorAccess: SectorAccessMap;
  onChangeSectorAccess: (next: SectorAccessMap) => void;
  onOpenManual: () => void;
  onOpenChromeImport: () => void;
  onOpenCatalog: () => void;
  onNavigate: (path: string) => void;
  onRefreshShortcuts: () => Promise<void>;
}

type SettingsSection = 'shortcuts' | 'appearance' | 'categories' | 'extension' | 'security' | 'access' | 'analytics';

export function WorkspaceSettingsModal({
  open,
  onClose,
  activeTab,
  canEditPrincipal,
  isAuthenticated,
  isSuperAdmin,
  shortcuts,
  appearance,
  onChangeAppearance,
  sectorAccess,
  onChangeSectorAccess,
  onOpenManual,
  onOpenChromeImport,
  onOpenCatalog,
  onNavigate,
  onRefreshShortcuts,
}: WorkspaceSettingsModalProps) {
  const { theme, setTheme } = useTheme();
  const { user, refreshUser } = useAuth();
  const [section, setSection] = useState<SettingsSection>('shortcuts');
  const [refreshingFavicons, setRefreshingFavicons] = useState(false);
  const backupFileRef = useRef<HTMLInputElement | null>(null);
  const [totpSetupData, setTotpSetupData] = useState<{ secret: string; otpauthUri: string } | null>(null);
  const [totpVerifyCode, setTotpVerifyCode] = useState('');
  const [disable2faPassword, setDisable2faPassword] = useState('');
  const [secBusy, setSecBusy] = useState(false);
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [accessSubTab, setAccessSubTab] = useState<'users' | 'profiles' | 'sectors' | 'domain'>('sectors');
  const [subdomainSlug, setSubdomainSlug] = useState(() => localStorage.getItem('mavtc_company_subdomain') || '');
  const [customDomain, setCustomDomain] = useState(() => localStorage.getItem('mavtc_company_custom_domain') || '');
  const [cpfCnpj, setCpfCnpj] = useState('');
  const [domainSaving, setDomainSaving] = useState(false);
  const [renamingKey, setRenamingKey] = useState<{ field: 'grupo' | 'categoria'; oldVal: string } | null>(null);
  const [renameText, setRenameText] = useState('');
  const [isUpdatingBulk, setIsUpdatingBulk] = useState(false);
  const [announcementText, setAnnouncementText] = useState('');
  const [announcementUrl, setAnnouncementUrl] = useState('');
  const [announcementSaving, setAnnouncementSaving] = useState(false);
  const [analyticsData, setAnalyticsData] = useState<Awaited<ReturnType<typeof desktopService.getAnalytics>> | null>(null);
  const [suggestionsList, setSuggestionsList] = useState<
    Awaited<ReturnType<typeof desktopService.listSuggestions>>['suggestions']
  >([]);
  const [globalAuditLogs, setGlobalAuditLogs] = useState<
    Awaited<ReturnType<typeof credentialService.getAuditLogs>>['logs']
  >([]);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [extStatus, setExtStatus] = useState<{ installed: boolean; authenticated: boolean }>({
    installed: false,
    authenticated: false,
  });
  const logoFileRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (!open || section !== 'analytics' || !isAuthenticated) return;
    let active = true;
    setAnalyticsLoading(true);
    Promise.all([
      tenantService.getAnnouncement(),
      desktopService.getAnalytics(),
      desktopService.listSuggestions(),
      credentialService.getAuditLogs(),
    ])
      .then(([ann, ana, sug, aud]) => {
        if (!active) return;
        setAnnouncementText(ann.announcement_text || '');
        setAnnouncementUrl(ann.announcement_url || '');
        setAnalyticsData(ana);
        setSuggestionsList(sug.suggestions || []);
        setGlobalAuditLogs(aud.logs || []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setAnalyticsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, section, isAuthenticated]);

  React.useEffect(() => {
    if (!open) return;
    return listenExtensionPresence((installed, authenticated = false) => {
      setExtStatus({ installed, authenticated });
    });
  }, [open]);

  const gruposCount = useMemo(() => {
    const map = new Map<string, number>();
    shortcuts.forEach((s) => {
      const g = s.grupo || 'Geral';
      map.set(g, (map.get(g) || 0) + 1);
    });
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'));
  }, [shortcuts]);

  const categoriasCount = useMemo(() => {
    const map = new Map<string, number>();
    shortcuts.forEach((s) => {
      const c = s.categoria || 'Geral';
      map.set(c, (map.get(c) || 0) + 1);
    });
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'));
  }, [shortcuts]);

  if (!open) return null;

  const isPrincipal = activeTab === 'principal';
  const parentLabel = isPrincipal ? 'Setores' : 'Categorias';
  const childLabel = isPrincipal ? 'Categorias' : 'Subcategorias';

  const handleRenameConfirm = async () => {
    if (!renamingKey) return;
    const nextVal = renameText.trim();
    if (!nextVal || nextVal === renamingKey.oldVal) {
      setRenamingKey(null);
      return;
    }

    const targets = shortcuts.filter((s) =>
      renamingKey.field === 'grupo'
        ? (s.grupo || 'Geral') === renamingKey.oldVal
        : (s.categoria || 'Geral') === renamingKey.oldVal
    );

    setIsUpdatingBulk(true);
    try {
      for (const s of targets) {
        await desktopService.updateShortcut(
          s.id,
          { [renamingKey.field]: nextVal },
          isAuthenticated
        );
      }
      await onRefreshShortcuts();
      toast.success(`"${renamingKey.oldVal}" renomeado para "${nextVal}" em ${targets.length} atalho(s).`);
      setRenamingKey(null);
    } catch {
      toast.error('Erro ao renomear em lote.');
    } finally {
      setIsUpdatingBulk(false);
    }
  };

  const handleMoveToGeral = async (field: 'grupo' | 'categoria', val: string) => {
    if (val === 'Geral') return;
    const targets = shortcuts.filter((s) =>
      field === 'grupo' ? (s.grupo || 'Geral') === val : (s.categoria || 'Geral') === val
    );
    setIsUpdatingBulk(true);
    try {
      for (const s of targets) {
        await desktopService.updateShortcut(s.id, { [field]: 'Geral' }, isAuthenticated);
      }
      await onRefreshShortcuts();
      toast.success(`"${val}" removido e ${targets.length} atalho(s) movido(s) para Geral.`);
    } catch {
      toast.error('Erro ao remover item.');
    } finally {
      setIsUpdatingBulk(false);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      toast.error('A imagem da logo deve ter no máximo 1 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeAppearance({ ...appearance, customLogoUrl: reader.result });
        toast.success('Logo da barra superior atualizada!');
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleSectorRole = (sector: string, roleId: string) => {
    const current = sectorAccess[sector] || ROLES_LIST.map((r) => r.id);
    const exists = current.includes(roleId);
    const updated = exists ? current.filter((r) => r !== roleId) : [...current, roleId];
    onChangeSectorAccess({
      ...sectorAccess,
      [sector]: updated.length > 0 ? updated : ['SUPER_ADMIN'],
    });
  };

  const handleRefreshHdFavicons = async () => {
    if (!isAuthenticated) {
      toast.info('Faça login para atualizar favicons em lote.');
      return;
    }
    setRefreshingFavicons(true);
    try {
      const scope = isPrincipal && canEditPrincipal ? 'principal' : 'personal';
      const res = await desktopService.refreshFaviconsBatch(scope);
      await onRefreshShortcuts();
      toast.success(
        `${res.updatedCount} de ${res.totalChecked} ícone(s) atualizado(s) para alta definição!`
      );
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Erro ao atualizar favicons em lote.');
    } finally {
      setRefreshingFavicons(false);
    }
  };

  const handleExportBackupJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      area: activeTab,
      shortcuts: shortcuts.map((s) => ({
        nome: s.nome,
        url: s.url,
        descricao: s.descricao || '',
        grupo: s.grupo || 'Geral',
        categoria: s.categoria || 'Geral',
        icone: s.icone || 'globe',
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mavtc-backup-${activeTab}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Backup exportado com ${shortcuts.length} atalho(s)!`);
  };

  const handleImportBackupJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const items = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.shortcuts) ? parsed.shortcuts : [];
      if (items.length === 0) {
        toast.error('Arquivo JSON não contém atalhos válidos.');
        return;
      }
      const res = await desktopService.importShortcuts(
        items,
        isPrincipal && canEditPrincipal,
        isAuthenticated
      );
      await onRefreshShortcuts();
      toast.success(`${res.count} atalho(s) importado(s) do backup!`);
    } catch {
      toast.error('Não foi possível ler o arquivo de backup JSON.');
    }
  };

  const handleStart2FA = async () => {
    setSecBusy(true);
    try {
      const res = await authService.setup2FA();
      setTotpSetupData({ secret: res.secret, otpauthUri: res.otpauthUri });
      setTotpVerifyCode('');
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Erro ao gerar chave 2FA');
    } finally {
      setSecBusy(false);
    }
  };

  const handleConfirm2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecBusy(true);
    try {
      await authService.verify2FA(totpVerifyCode);
      setTotpSetupData(null);
      setTotpVerifyCode('');
      await refreshUser();
      toast.success('Autenticação em 2 Fatores (2FA) ativada com sucesso!');
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Código inválido');
    } finally {
      setSecBusy(false);
    }
  };

  const handleDisable2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecBusy(true);
    try {
      await authService.disable2FA(disable2faPassword);
      setDisable2faPassword('');
      await refreshUser();
      toast.success('2FA desativado na sua conta.');
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Erro ao desativar 2FA');
    } finally {
      setSecBusy(false);
    }
  };

  const handleChangeOwnPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecBusy(true);
    try {
      await authService.changePassword(currentPwd, newPwd);
      setCurrentPwd('');
      setNewPwd('');
      toast.success('Senha alterada com sucesso!');
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Erro ao alterar senha');
    } finally {
      setSecBusy(false);
    }
  };

  const tabs: Array<{ id: SettingsSection; label: string; icon: React.ElementType }> = [
    { id: 'shortcuts', label: 'Atalhos', icon: Plus },
    { id: 'appearance', label: 'Aparência & Grade', icon: Palette },
    { id: 'categories', label: `${parentLabel} & ${childLabel}`, icon: FolderTree },
    { id: 'extension', label: 'Extensão Auto-Login', icon: Download },
    ...(isAuthenticated ? [{ id: 'security' as const, label: 'Segurança & 2FA', icon: ShieldCheck }] : []),
    ...(isPrincipal && canEditPrincipal
      ? [{ id: 'access' as const, label: 'Usuários & Setores', icon: Shield }]
      : []),
    ...(isPrincipal && canEditPrincipal && isAuthenticated
      ? [{ id: 'analytics' as const, label: 'Comunicado & Analytics', icon: BarChart3 }]
      : []),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4">
      <div className="w-full max-w-4xl h-[640px] max-h-[90vh] flex flex-col bg-slate-900 border border-cyan-400/25 rounded-3xl shadow-2xl overflow-hidden text-white">
        {/* Topo */}
        <div className="px-6 py-4 border-b border-white/10 bg-gradient-to-r from-[#071530] via-[#0b234d] to-[#081a3a] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-black text-white">Configurações</h2>
            <span
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${
                isPrincipal
                  ? 'bg-sky-500/15 text-sky-300 border-sky-400/30'
                  : 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30'
              }`}
            >
              {isPrincipal ? 'Área Compartilhada' : 'Área Pessoal'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navegação em Abas */}
        <div className="px-6 pt-3 pb-0 border-b border-white/10 bg-slate-950/40 flex flex-wrap items-center gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`px-3 py-2.5 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-cyan-400 text-cyan-300'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Conteúdo */}
        <div className="p-6 overflow-y-auto overflow-x-hidden flex-1 space-y-5">
          {/* ABA 1: ATALHOS */}
          {section === 'shortcuts' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-400">
                Escolha como deseja adicionar ou gerenciar os atalhos desta área:
              </p>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenManual();
                }}
                className="w-full p-4 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-sky-500/10 hover:border-sky-400/40 transition-all flex items-center gap-4 text-left cursor-pointer group"
              >
                <div className="w-11 h-11 rounded-xl bg-sky-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Plus className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-white">Cadastro Manual &amp; Gerenciar</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Crie um atalho personalizado do zero ou edite/remova os atalhos existentes.
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-sky-300 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenChromeImport();
                }}
                className="w-full p-4 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-cyan-500/10 hover:border-cyan-400/40 transition-all flex items-center gap-4 text-left cursor-pointer group"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-white">Importar Favoritos do Google Chrome</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Envie o arquivo .html ou .json exportado do Chrome com suas pastas.
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCatalog();
                }}
                className="w-full p-4 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-indigo-500/10 hover:border-indigo-400/40 transition-all flex items-center gap-4 text-left cursor-pointer group"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Compass className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-white">Catálogo de Ferramentas</h3>
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-black bg-indigo-500/30 text-indigo-300 border border-indigo-500/40">
                      +500 Apps
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Explore e adicione ferramentas prontas de TI, ERP, Nuvem e Gestão com 1 clique.
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-300 shrink-0" />
              </button>

              {/* Manutenção: Atualizar Ícones HD em lote + Backup JSON */}
              <div className="pt-2 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={refreshingFavicons || !isAuthenticated}
                  onClick={handleRefreshHdFavicons}
                  className="p-3.5 rounded-2xl border border-cyan-400/25 bg-cyan-500/5 hover:bg-cyan-500/15 disabled:opacity-50 transition-all flex items-center gap-3 text-left cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center shrink-0">
                    <RefreshCw className={`w-5 h-5 ${refreshingFavicons ? 'animate-spin' : ''}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white">Atualizar Ícones HD em Lote</div>
                    <div className="text-[11px] text-slate-400">
                      {refreshingFavicons ? 'Re-escaneando favicons HD...' : 'Melhora ícones antigos borrados'}
                    </div>
                  </div>
                </button>

                <div className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.03] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                      <FileJson className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white">Backup JSON</div>
                      <div className="text-[11px] text-slate-400">Exportar ou restaurar</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleExportBackupJson}
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 text-[11px] font-bold cursor-pointer"
                      title="Exportar JSON"
                    >
                      Exportar
                    </button>
                    <button
                      type="button"
                      onClick={() => backupFileRef.current?.click()}
                      className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer"
                      title="Importar JSON"
                    >
                      Importar
                    </button>
                    <input
                      ref={backupFileRef}
                      type="file"
                      accept="application/json,.json"
                      onChange={handleImportBackupJson}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ABA 2: APARÊNCIA & GRADE */}
          {section === 'appearance' && (
            <div className="space-y-6">
              {/* Modo Claro / Escuro */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  {theme === 'dark' ? (
                    <Moon className="w-3.5 h-3.5 text-cyan-400" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                  )}
                  <span>Modo de Cor da Interface</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    className={`p-3 rounded-xl border flex items-center gap-2.5 transition-all cursor-pointer ${
                      theme === 'dark'
                        ? 'border-cyan-400 bg-cyan-500/15 text-white ring-1 ring-cyan-400/50'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    <Moon className="w-4 h-4 text-cyan-300" />
                    <span className="text-xs font-bold">Modo Escuro</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    className={`p-3 rounded-xl border flex items-center gap-2.5 transition-all cursor-pointer ${
                      theme === 'light'
                        ? 'border-amber-400 bg-amber-500/15 text-white ring-1 ring-amber-400/50'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    <Sun className="w-4 h-4 text-amber-300" />
                    <span className="text-xs font-bold">Modo Claro</span>
                  </button>
                </div>
              </div>

              {/* Estilos de Fundo (6 opções) */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Plano de Fundo da Área de Trabalho</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'obsidian', label: 'Obsidiana Neon', preview: 'bg-[#0a0f1d]' },
                    { id: 'deep_blue', label: 'Azul Espacial', preview: 'bg-gradient-to-br from-[#040b1f] via-[#0a1e47] to-[#082f49]' },
                    { id: 'purple_aurora', label: 'Aurora Roxa', preview: 'bg-gradient-to-br from-[#0f0724] via-[#24104f] to-[#1e1b4b]' },
                    { id: 'emerald_matrix', label: 'Esmeralda Tech', preview: 'bg-gradient-to-br from-[#031917] via-[#063b33] to-[#022c22]' },
                    { id: 'slate_pro', label: 'Grafite Executivo', preview: 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800' },
                    { id: 'clean_light', label: 'Branco Minimal', preview: 'bg-gradient-to-br from-slate-100 via-white to-sky-50' },
                  ].map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => {
                        onChangeAppearance({
                          ...appearance,
                          backgroundStyle: bg.id as WorkspaceAppearanceSettings['backgroundStyle'],
                        });
                        if (bg.id === 'clean_light') setTheme('light');
                      }}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        appearance.backgroundStyle === bg.id
                          ? 'border-cyan-400 bg-cyan-500/10 ring-1 ring-cyan-400/50'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <div className={`h-6 w-full rounded-md ${bg.preview} border border-white/15 mb-2`} />
                      <span className="text-xs font-semibold text-white">{bg.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tema da Barra Superior */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Tema da Barra Superior</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'cyan_neon', label: 'Azul Neon', preview: 'from-[#071530] via-[#0b234d] to-[#081a3a] border-cyan-400' },
                    { id: 'purple_cyber', label: 'Roxo Cyber', preview: 'from-[#1a0b3b] via-[#2e1065] to-[#1e1b4b] border-purple-400' },
                    { id: 'emerald_tech', label: 'Esmeralda Tech', preview: 'from-[#042f2e] via-[#064e3b] to-[#022c22] border-emerald-400' },
                    { id: 'slate_dark', label: 'Grafite Escuro', preview: 'from-slate-950 via-slate-900 to-slate-950 border-slate-500' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        onChangeAppearance({
                          ...appearance,
                          headerTheme: item.id as WorkspaceAppearanceSettings['headerTheme'],
                        })
                      }
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        appearance.headerTheme === item.id
                          ? 'border-cyan-400 bg-cyan-500/10 ring-1 ring-cyan-400/50'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <div className={`h-5 w-full rounded-md bg-gradient-to-r ${item.preview} border mb-2`} />
                      <span className="text-xs font-semibold text-white">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Logo da Barra Superior (apenas Área Compartilhada) */}
              {isPrincipal && canEditPrincipal && (
              <div className="space-y-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Logo da Barra Superior</span>
                </label>
                <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-11 px-3 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center shrink-0">
                      {appearance.customLogoUrl ? (
                        <AdaptiveLogo
                          src={appearance.customLogoUrl}
                          alt="Logo Preview"
                          className="h-8 max-w-[140px] object-contain"
                        />
                      ) : (
                        <img
                          src="/assets/mavtc-icon.png"
                          alt="Logo Preview"
                          className="h-8 max-w-[140px] object-contain"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white">
                        {appearance.customLogoUrl ? 'Logo Personalizada Ativa' : 'Logo Padrão MAVTC'}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        PNG, SVG ou JPG (máx. 1 MB) para substituir a logo no topo.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <input
                      ref={logoFileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleLogoUpload}
                    />
                    <button
                      type="button"
                      onClick={() => logoFileRef.current?.click()}
                      className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-white cursor-pointer"
                    >
                      Alterar Logo
                    </button>
                    {appearance.customLogoUrl && (
                      <button
                        type="button"
                        onClick={() => onChangeAppearance({ ...appearance, customLogoUrl: '' })}
                        className="p-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer"
                        title="Restaurar logo padrão"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              )}

              {/* Colunas da Grade */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <LayoutGrid className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Quantidade de Colunas na Grade</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {(['auto', 4, 5, 6, 7, 8] as const).map((col) => (
                    <button
                      key={String(col)}
                      type="button"
                      onClick={() => onChangeAppearance({ ...appearance, gridColumns: col })}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        appearance.gridColumns === col
                          ? 'bg-cyan-500 text-white border-cyan-400 shadow-md shadow-cyan-500/25'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {col === 'auto' ? 'Automático' : `${col} colunas`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tamanho dos Atalhos & Nomes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                    Tamanho dos Atalhos
                  </label>
                  <div className="flex gap-2">
                    {[
                      { id: 'sm', label: 'Pequeno' },
                      { id: 'md', label: 'Médio' },
                      { id: 'lg', label: 'Grande' },
                    ].map((sz) => (
                      <button
                        key={sz.id}
                        type="button"
                        onClick={() =>
                          onChangeAppearance({
                            ...appearance,
                            shortcutSize: sz.id as WorkspaceAppearanceSettings['shortcutSize'],
                          })
                        }
                        className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          appearance.shortcutSize === sz.id
                            ? 'bg-indigo-600 text-white border-indigo-400'
                            : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        {sz.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                    Nomes dos Atalhos
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeAppearance({
                        ...appearance,
                        showShortcutNames: !appearance.showShortcutNames,
                      })
                    }
                    className={`w-full py-2 px-3.5 rounded-xl text-xs font-bold border flex items-center justify-between transition-all cursor-pointer ${
                      appearance.showShortcutNames
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    <span>Exibir nome abaixo do ícone</span>
                    <span>{appearance.showShortcutNames ? 'Visível' : 'Oculto'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ABA 3: SETORES / CATEGORIAS / SUBCATEGORIAS */}
          {section === 'categories' && (
            <div className="space-y-6">
              {[
                { title: parentLabel, field: 'grupo' as const, entries: gruposCount },
                { title: childLabel, field: 'categoria' as const, entries: categoriasCount },
              ].map((group) => (
                <div key={group.field} className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      {group.title} ({group.entries.length})
                    </h3>
                    <span className="text-[11px] text-slate-500">
                      Renomeie ou mova atalhos para &quot;Geral&quot;
                    </span>
                  </div>

                  {group.entries.length === 0 ? (
                    <div className="p-4 rounded-xl border border-dashed border-white/10 text-xs text-slate-500 text-center">
                      Nenhum item cadastrado nesta área ainda.
                    </div>
                  ) : (
                    <div className="divide-y divide-white/5 rounded-2xl border border-white/10 bg-slate-950/50 overflow-hidden">
                      {group.entries.map(([name, count]) => {
                        const isRenaming =
                          renamingKey?.field === group.field && renamingKey.oldVal === name;
                        return (
                          <div
                            key={name}
                            className="px-4 py-2.5 flex items-center justify-between gap-3"
                          >
                            {isRenaming ? (
                              <div className="flex items-center gap-2 flex-1">
                                <input
                                  type="text"
                                  autoFocus
                                  value={renameText}
                                  onChange={(e) => setRenameText(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleRenameConfirm();
                                    if (e.key === 'Escape') setRenamingKey(null);
                                  }}
                                  className="flex-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-cyan-400 text-xs text-white outline-none"
                                />
                                <button
                                  type="button"
                                  disabled={isUpdatingBulk}
                                  onClick={handleRenameConfirm}
                                  className="p-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white cursor-pointer"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setRenamingKey(null)}
                                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <>
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="text-xs font-semibold text-white truncate">
                                    {name}
                                  </span>
                                  <span className="px-1.5 py-0.5 rounded-md bg-white/5 text-[10px] font-mono text-slate-400">
                                    {count} {count === 1 ? 'app' : 'apps'}
                                  </span>
                                </div>
                                {name !== 'Geral' && (
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      disabled={isUpdatingBulk}
                                      onClick={() => {
                                        setRenamingKey({ field: group.field, oldVal: name });
                                        setRenameText(name);
                                      }}
                                      className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-white/5 cursor-pointer"
                                      title="Renomear"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isUpdatingBulk}
                                      onClick={() => handleMoveToGeral(group.field, name)}
                                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                                      title="Remover (mover atalhos para Geral)"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ABA: EXTENSÃO AUTO-LOGIN */}
          {section === 'extension' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-indigo-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shrink-0">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white">
                      Extensão MAVTC Auto-Login (Chrome / Edge / Brave)
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Clique no atalho e entre automaticamente nos seus sistemas usando o cofre criptografado.
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold">
                      {extStatus.installed ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {extStatus.authenticated
                            ? 'Extensão instalada e conectada'
                            : 'Extensão instalada (faça login no ícone da extensão)'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                          Extensão ainda não detectada neste navegador
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <a
                  href="/downloads/mavtc-autologin-extension.zip"
                  download="mavtc-autologin-extension.zip"
                  onClick={() => toast.success('Download da extensão iniciado!')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black transition-colors shrink-0 shadow-lg shadow-cyan-500/20"
                >
                  <Download className="w-4 h-4" />
                  <span>Baixar Extensão (.zip)</span>
                </a>
              </div>

              <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Como instalar em 1 minuto
                </h4>
                <ol className="space-y-2 text-xs text-slate-300 list-decimal list-inside">
                  <li>
                    Clique em <strong className="text-white">Baixar Extensão (.zip)</strong> e extraia a pasta no seu computador.
                  </li>
                  <li>
                    No navegador, acesse{' '}
                    <code className="px-1.5 py-0.5 rounded bg-slate-950 text-cyan-300 border border-white/10">
                      chrome://extensions
                    </code>{' '}
                    (ou{' '}
                    <code className="px-1.5 py-0.5 rounded bg-slate-950 text-cyan-300 border border-white/10">
                      edge://extensions
                    </code>
                    ).
                  </li>
                  <li>
                    Ative o <strong className="text-white">Modo do desenvolvedor</strong> no canto superior direito.
                  </li>
                  <li>
                    Clique em <strong className="text-white">Carregar sem compactação</strong> e selecione a pasta extraída.
                  </li>
                  <li>
                    Clique no ícone do <strong className="text-white">MAVTC Cofre</strong> na barra do navegador e entre com sua senha única do MAVTC.
                  </li>
                </ol>
              </div>
            </div>
          )}

          {/* ABA 4: USUÁRIOS, PERFIS & ACESSOS A SETORES (MODO COMPARTILHADO) */}
          {section === 'access' && isPrincipal && canEditPrincipal && (
            <div className="space-y-4">
              {/* Sub-abas */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/60 border border-white/10">
                {[
                  { id: 'sectors', label: 'Acesso a Setores', icon: Lock },
                  { id: 'domain', label: 'Subdomínio', icon: Globe },
                  { id: 'users', label: 'Usuários', icon: Users },
                  { id: 'profiles', label: 'Perfis & Permissões', icon: Shield },
                ].map((sub) => {
                  const Icon = sub.icon;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setAccessSubTab(sub.id as any)}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        accessSubTab === sub.id
                          ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/30'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{sub.label}</span>
                    </button>
                  );
                })}
              </div>

              {accessSubTab === 'sectors' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-400">
                    Defina quais perfis de usuário podem visualizar cada setor da Área Compartilhada:
                  </p>
                  {gruposCount.length === 0 ? (
                    <div className="p-4 rounded-xl border border-dashed border-white/10 text-xs text-slate-500 text-center">
                      Nenhum setor criado ainda. Crie setores na aba de Atalhos.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {gruposCount.map(([sector, count]) => {
                        const allowed = sectorAccess[sector] || ROLES_LIST.map((r) => r.id);
                        return (
                          <div
                            key={sector}
                            className="p-3.5 rounded-2xl border border-white/10 bg-slate-950/50 space-y-2.5"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-white">{sector}</span>
                              <span className="text-[10px] text-slate-400 font-mono">
                                {count} {count === 1 ? 'app' : 'apps'}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {ROLES_LIST.map((role) => {
                                const active = allowed.includes(role.id);
                                return (
                                  <button
                                    key={role.id}
                                    type="button"
                                    onClick={() => toggleSectorRole(sector, role.id)}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                                      active
                                        ? 'bg-sky-500/20 border-sky-400/40 text-sky-200'
                                        : 'bg-white/5 border-white/10 text-slate-500 hover:text-slate-300'
                                    }`}
                                  >
                                    {role.label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {accessSubTab === 'domain' && !isAuthenticated && (
                <div className="p-6 rounded-2xl border border-cyan-400/25 bg-slate-950/60 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 flex items-center justify-center mx-auto">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">Crie sua conta primeiro</h4>
                    <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                      Para vincular um subdomínio <strong className="text-cyan-300">.mavtc.com</strong> ou ativar um{' '}
                      <strong className="text-amber-300">domínio próprio</strong>, cadastre sua empresa ou entre na sua conta.
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate('/register');
                      }}
                      className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-white cursor-pointer"
                    >
                      Criar Conta
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate('/login');
                      }}
                      className="px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white cursor-pointer"
                    >
                      Já tenho conta (Entrar)
                    </button>
                  </div>
                </div>
              )}

              {accessSubTab === 'domain' && isAuthenticated && (
                <div className="space-y-4">
                  {/* Opção 1: Subdomínio Gratuito *.mavtc.com */}
                  <div className="p-4 rounded-2xl border border-white/10 bg-slate-950/50 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shrink-0">
                          <Globe className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white">Subdomínio mavtc.com</h4>
                          <p className="text-[11px] text-slate-400">
                            Criação automática de CNAME via API da Cloudflare (incluso).
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                        Gratuito
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="flex-1 flex items-center rounded-xl border border-white/15 bg-slate-900 overflow-hidden focus-within:border-cyan-400">
                        <input
                          type="text"
                          value={subdomainSlug}
                          onChange={(e) =>
                            setSubdomainSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))
                          }
                          placeholder="minhaempresa"
                          className="flex-1 px-3 py-2 bg-transparent text-xs text-white outline-none"
                        />
                        <span className="px-3 py-2 bg-white/5 border-l border-white/10 text-xs font-mono text-slate-400">
                          .mavtc.com
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={domainSaving || !subdomainSlug.trim()}
                        onClick={async () => {
                          setDomainSaving(true);
                          try {
                            localStorage.setItem('mavtc_company_subdomain', subdomainSlug);
                            if (isAuthenticated) {
                              await api.post('/tenants/domain/subdomain', { subdomain: subdomainSlug });
                            }
                            toast.success(`Subdomínio ${subdomainSlug}.mavtc.com salvo e provisionado!`);
                          } catch (err: any) {
                            toast.error(err?.response?.data?.error || 'Erro ao salvar subdomínio.');
                          } finally {
                            setDomainSaving(false);
                          }
                        }}
                        className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-xs font-bold text-white cursor-pointer shrink-0"
                      >
                        Salvar Subdomínio
                      </button>
                    </div>
                  </div>

                  {/* Opção 2: Domínio Próprio (Cloudflare for SaaS - Taxa única R$ 59,90) */}
                  <div className="p-4 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/10 via-slate-950/60 to-slate-950/80 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
                          <ExternalLink className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white">Domínio Próprio (Cloudflare for SaaS)</h4>
                          <p className="text-[11px] text-slate-300">
                            Use seu próprio domínio (ex: <span className="text-amber-300">portal.suaempresa.com.br</span>) com SSL automático.
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-500/20 text-amber-300 border border-amber-400/40 shrink-0">
                        Taxa única R$ 59,90
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={customDomain}
                        onChange={(e) => setCustomDomain(e.target.value.toLowerCase().trim())}
                        placeholder="portal.suaempresa.com.br"
                        className="flex-1 px-3 py-2 rounded-xl border border-white/15 bg-slate-900 text-xs text-white outline-none focus:border-amber-400"
                      />
                      <input
                        type="text"
                        value={cpfCnpj}
                        onChange={(e) => setCpfCnpj(e.target.value)}
                        placeholder="CPF/CNPJ (para Asaas)"
                        className="sm:w-44 px-3 py-2 rounded-xl border border-white/15 bg-slate-900 text-xs text-white outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={domainSaving}
                        onClick={async () => {
                          const cleanDomain = customDomain.trim().toLowerCase();
                          const cleanDoc = cpfCnpj.replace(/\D/g, '');
                          if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(cleanDomain)) {
                            toast.error('Preencha um domínio próprio válido (ex: portal.suaempresa.com.br).');
                            return;
                          }
                          if (cleanDoc.length !== 11 && cleanDoc.length !== 14) {
                            toast.error('Preencha um CPF (11 dígitos) ou CNPJ (14 dígitos) válido.');
                            return;
                          }
                          localStorage.setItem('mavtc_company_custom_domain', cleanDomain);
                          setDomainSaving(true);
                          try {
                            await api.post('/tenants/domain/custom', {
                              custom_domain: cleanDomain,
                              cpf_cnpj: cleanDoc,
                              success_url: window.location.origin,
                            });
                            toast.success(`Domínio próprio ${cleanDomain} ativado na Cloudflare!`);
                          } catch (err: any) {
                            const paymentUrl = err?.response?.data?.paymentUrl;
                            if (err?.response?.status === 402 && paymentUrl) {
                              toast.info('Cobrança de R$ 59,90 gerada! Redirecionando para o Asaas...');
                              window.open(paymentUrl, '_blank', 'noopener,noreferrer');
                            } else {
                              toast.error(err?.response?.data?.error || 'Erro ao gerar cobrança no Asaas.');
                            }
                          } finally {
                            setDomainSaving(false);
                          }
                        }}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 text-xs font-black cursor-pointer shrink-0 flex items-center justify-center gap-1.5"
                      >
                        <span>Ativar (R$ 59,90)</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>

                      {isAuthenticated && (
                        <button
                          type="button"
                          disabled={domainSaving}
                          onClick={async () => {
                            setDomainSaving(true);
                            try {
                              const res = await api.post('/tenants/domain/verify-payment');
                              if (res.data?.paid) {
                                toast.success('Pagamento confirmado! Domínio próprio liberado.');
                              } else {
                                toast.info(`Status no Asaas: ${res.data?.status || 'Pendente'}`);
                              }
                            } catch (err: any) {
                              toast.error(err?.response?.data?.error || 'Erro ao verificar pagamento.');
                            } finally {
                              setDomainSaving(false);
                            }
                          }}
                          className="px-3.5 py-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 text-xs font-bold cursor-pointer"
                        >
                          Já paguei — Verificar Agora
                        </button>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-400">
                      Após o pagamento da taxa única de <strong>R$ 59,90</strong> no Asaas, aponte um{' '}
                      <code className="text-amber-200">CNAME</code> do seu domínio para{' '}
                      <code className="text-amber-200">mavtc.com</code>.
                    </p>
                  </div>
                </div>
              )}

              {accessSubTab === 'users' && (
                <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/50 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Gestão de Usuários</h4>
                      <p className="text-xs text-slate-400">
                        Cadastre operadores, defina cargos, ative/inative contas e vincule perfis.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate(isAuthenticated ? '/admin/users' : '/login');
                    }}
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{isAuthenticated ? 'Abrir Painel de Usuários' : 'Entrar para Gerenciar Usuários'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {accessSubTab === 'profiles' && (
                <div className="p-5 rounded-2xl border border-white/10 bg-slate-950/50 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 flex items-center justify-center">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Perfis de Acesso &amp; Empresas</h4>
                      <p className="text-xs text-slate-400">
                        Configure permissões granulares por perfil (RBAC) e gerencie empresas clientes.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate(isAuthenticated ? '/admin/profiles' : '/login');
                      }}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{isAuthenticated ? 'Abrir Perfis de Acesso' : 'Entrar como Admin'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigate('/admin/tenants');
                        }}
                        className="px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Building2 className="w-3.5 h-3.5" />
                        <span>Empresas (B2B)</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
          {/* ABA SEGURANÇA & 2FA */}
          {section === 'security' && isAuthenticated && (
            <div className="space-y-5">
              {/* 2FA TOTP */}
              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Autenticação em Dois Fatores (2FA — Google Authenticator / Authy)</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Adiciona um código de 6 dígitos (TOTP) no login para proteger o acesso ao seu cofre de senhas.
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0 ${
                      user?.totpEnabled
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                        : 'bg-slate-800 text-slate-400 border border-white/10'
                    }`}
                  >
                    {user?.totpEnabled ? 'Ativo' : 'Desativado'}
                  </span>
                </div>

                {!user?.totpEnabled && !totpSetupData && (
                  <button
                    type="button"
                    disabled={secBusy}
                    onClick={handleStart2FA}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-xs font-bold text-white cursor-pointer"
                  >
                    Ativar 2FA na minha conta
                  </button>
                )}

                {totpSetupData && (
                  <form onSubmit={handleConfirm2FA} className="space-y-3 p-4 rounded-xl bg-slate-950/70 border border-emerald-500/30">
                    <p className="text-xs text-slate-300">
                      1. Adicione a chave secreta abaixo no seu aplicativo autenticador (Google Authenticator, Authy, 1Password ou Bitwarden):
                    </p>
                    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/10">
                      <code className="text-xs font-mono text-emerald-300 break-all">{totpSetupData.secret}</code>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(totpSetupData.secret);
                          toast.success('Chave 2FA copiada!');
                        }}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                        title="Copiar chave secreta"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-300">
                      2. Digite o código de 6 dígitos exibido no app para confirmar:
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        required
                        value={totpVerifyCode}
                        onChange={(e) => setTotpVerifyCode(e.target.value.replace(/\D/g, ''))}
                        placeholder="000000"
                        className="w-40 px-3 py-2 rounded-xl bg-slate-900 border border-emerald-500/40 text-center font-mono text-sm tracking-widest text-white outline-none"
                      />
                      <button
                        type="submit"
                        disabled={secBusy || totpVerifyCode.length !== 6}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-xs font-bold text-white cursor-pointer"
                      >
                        Confirmar e Ativar
                      </button>
                      <button
                        type="button"
                        onClick={() => setTotpSetupData(null)}
                        className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                )}

                {user?.totpEnabled && (
                  <form onSubmit={handleDisable2FA} className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                    <input
                      type="password"
                      required
                      value={disable2faPassword}
                      onChange={(e) => setDisable2faPassword(e.target.value)}
                      placeholder="Confirme sua senha para desativar 2FA"
                      className="flex-1 min-w-[200px] px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white outline-none"
                    />
                    <button
                      type="submit"
                      disabled={secBusy}
                      className="px-4 py-2 rounded-xl bg-rose-600/80 hover:bg-rose-600 disabled:opacity-50 text-xs font-bold text-white cursor-pointer"
                    >
                      Desativar 2FA
                    </button>
                  </form>
                )}
              </div>

              {/* Alterar Senha */}
              <form onSubmit={handleChangeOwnPassword} className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] space-y-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-sky-400" />
                  <span>Alterar Senha da Conta</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="password"
                    required
                    value={currentPwd}
                    onChange={(e) => setCurrentPwd(e.target.value)}
                    placeholder="Senha atual"
                    className="px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white outline-none focus:border-sky-400"
                  />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPwd}
                    onChange={(e) => setNewPwd(e.target.value)}
                    placeholder="Nova senha (mín. 6 caracteres)"
                    className="px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <button
                  type="submit"
                  disabled={secBusy}
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-xs font-bold text-white cursor-pointer"
                >
                  Atualizar Senha
                </button>
              </form>
            </div>
          )}

          {/* ABA 7: COMUNICADO & ANALYTICS (ADMIN) */}
          {section === 'analytics' && isPrincipal && canEditPrincipal && isAuthenticated && (
            <div className="space-y-6">
              {/* Banner de Comunicado Global */}
              <div className="p-4 rounded-2xl bg-white/5 border border-cyan-400/20 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
                  <Megaphone className="w-4 h-4" />
                  <span>Comunicado Global da Empresa</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Exibe um banner discreto no topo do workspace para todos os colaboradores da empresa. Deixe vazio para remover.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={announcementText}
                    onChange={(e) => setAnnouncementText(e.target.value)}
                    placeholder="Ex: Manutenção programada no ERP hoje às 22h"
                    className="px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white outline-none focus:border-cyan-400"
                  />
                  <input
                    type="url"
                    value={announcementUrl}
                    onChange={(e) => setAnnouncementUrl(e.target.value)}
                    placeholder="Link opcional (https://...)"
                    className="px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white outline-none focus:border-cyan-400"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={announcementSaving}
                    onClick={async () => {
                      setAnnouncementSaving(true);
                      try {
                        await tenantService.updateAnnouncement(announcementText, announcementUrl);
                        toast.success(
                          announcementText.trim()
                            ? 'Comunicado publicado para a empresa!'
                            : 'Comunicado removido!'
                        );
                      } catch {
                        toast.error('Erro ao salvar comunicado.');
                      } finally {
                        setAnnouncementSaving(false);
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-xs font-bold text-white cursor-pointer"
                  >
                    {announcementSaving ? 'Salvando...' : 'Salvar Comunicado'}
                  </button>
                  {announcementText && (
                    <button
                      type="button"
                      disabled={announcementSaving}
                      onClick={async () => {
                        setAnnouncementText('');
                        setAnnouncementUrl('');
                        setAnnouncementSaving(true);
                        try {
                          await tenantService.updateAnnouncement('', '');
                          toast.success('Comunicado removido!');
                        } finally {
                          setAnnouncementSaving(false);
                        }
                      }}
                      className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 cursor-pointer"
                    >
                      Limpar
                    </button>
                  )}
                </div>
              </div>

              {/* Analytics de Uso */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                  <BarChart3 className="w-4 h-4 text-sky-400" />
                  <span>Analytics de Uso dos Atalhos</span>
                </div>

                {analyticsLoading ? (
                  <div className="py-8 text-center text-xs text-slate-400">Carregando métricas...</div>
                ) : analyticsData ? (
                  <>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                        <div className="text-[10px] uppercase font-bold text-slate-400">Total de Acessos</div>
                        <div className="text-xl font-black text-sky-300 mt-1">
                          {analyticsData.summary.total_clicks}
                        </div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                        <div className="text-[10px] uppercase font-bold text-slate-400">Atalhos Ativos</div>
                        <div className="text-xl font-black text-white mt-1">
                          {analyticsData.summary.total_shortcuts}
                        </div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                        <div className="text-[10px] uppercase font-bold text-slate-400">Corporativos</div>
                        <div className="text-xl font-black text-emerald-300 mt-1">
                          {analyticsData.summary.corporate_shortcuts}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                        <div className="text-xs font-bold text-white">Mais Acessados</div>
                        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                          {analyticsData.topShortcuts.length === 0 ? (
                            <p className="text-[11px] text-slate-500">Nenhum acesso registrado ainda.</p>
                          ) : (
                            analyticsData.topShortcuts.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between text-xs py-1 border-b border-white/5 last:border-0"
                              >
                                <span className="truncate text-slate-200 pr-2">{item.nome}</span>
                                <span className="font-mono font-bold text-sky-300 shrink-0">
                                  {item.click_count}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                        <div className="text-xs font-bold text-amber-300">
                          Corporativos Sem Acessos ({analyticsData.unusedCorporate.length})
                        </div>
                        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                          {analyticsData.unusedCorporate.length === 0 ? (
                            <p className="text-[11px] text-slate-500">Todos os apps corporativos já foram acessados.</p>
                          ) : (
                            analyticsData.unusedCorporate.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between text-xs py-1 border-b border-white/5 last:border-0"
                              >
                                <span className="truncate text-slate-300 pr-2">{item.nome}</span>
                                <span className="text-[10px] text-slate-500 shrink-0">
                                  {item.grupo} / {item.categoria}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="py-6 text-center text-xs text-slate-500">
                    Não foi possível carregar os dados de analytics.
                  </div>
                )}
              </div>

              {/* Fila de Sugestões de Colaboradores */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-xs font-bold text-white">
                  Sugestões de Apps Pendentes ({suggestionsList.length})
                </div>
                {suggestionsList.length === 0 ? (
                  <p className="text-[11px] text-slate-500">Nenhuma sugestão aguardando aprovação.</p>
                ) : (
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {suggestionsList.map((sug) => (
                      <div
                        key={sug.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-950/60 border border-white/10"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">{sug.nome}</div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {sug.url} • {sug.grupo}/{sug.categoria} • por {sug.user_name || 'Colaborador'}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                await desktopService.approveSuggestion(sug.id);
                                setSuggestionsList((prev) => prev.filter((x) => x.id !== sug.id));
                                await onRefreshShortcuts();
                                toast.success(`"${sug.nome}" aprovado e adicionado à Área Compartilhada!`);
                              } catch {
                                toast.error('Erro ao aprovar sugestão.');
                              }
                            }}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold cursor-pointer"
                          >
                            Aprovar
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                await desktopService.rejectSuggestion(sug.id);
                                setSuggestionsList((prev) => prev.filter((x) => x.id !== sug.id));
                                toast.info(`Sugestão "${sug.nome}" recusada.`);
                              } catch {
                                toast.error('Erro ao recusar sugestão.');
                              }
                            }}
                            className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[11px] font-semibold cursor-pointer"
                          >
                            Recusar
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Auditoria Global do Cofre */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span>Auditoria Global do Cofre (Últimos acessos)</span>
                </div>
                {globalAuditLogs.length === 0 ? (
                  <p className="text-[11px] text-slate-500">Nenhum evento de auditoria registrado ainda.</p>
                ) : (
                  <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                    {globalAuditLogs.slice(0, 30).map((log) => (
                      <div
                        key={log.id}
                        className="flex items-center justify-between gap-2 text-[11px] py-1.5 border-b border-white/5 last:border-0"
                      >
                        <div className="min-w-0">
                          <span className="font-semibold text-slate-200">{log.actor_name || 'Usuário'}</span>
                          <span className="text-slate-400"> • {log.action} • </span>
                          <span className="text-cyan-300">{log.shortcut_name || `#${log.shortcut_id}`}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 shrink-0">
                          {new Date(log.created_at).toLocaleString('pt-BR', {
                            day: '2-digit',
                            month: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
