import React, { useState, useMemo, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  Search,
  Plus,
  Trash2,
  Globe,
  ExternalLink,
  Pencil,
  Copy,
  Loader2,
  Sparkles,
  Building2,
  User as UserIcon,
  X,
  Check,
  Tag,
} from 'lucide-react';
import { useAuth } from '../store/AuthContext';
import { useTenant } from '../store/TenantContext';
import { desktopService } from '../services/desktopService';
import type { DesktopShortcut } from '../types';
import {
  PRESET_TOOLS_CATALOG,
  PRESET_CATALOG_CATEGORIES,
  type PresetTool,
} from '../data/presetToolsCatalog';
import { cn } from '../lib/utils';

// Logos Oficiais SVG
function ZabbixLogo({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn('shrink-0', className)} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="12" fill="#D40000" />
      <path d="M12 13.5h24v4.5L19.5 30H36v4.5H12v-4.5L28.5 18H12v-4.5z" fill="#FFFFFF" />
    </svg>
  );
}

function GrafanaLogo({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 351 365" className={cn('shrink-0', className)} xmlns="http://www.w3.org/2000/svg">
      <linearGradient id="grafanaGrad" gradientUnits="userSpaceOnUse" x1="175.5" y1="30%" x2="175.5" y2="99%">
        <stop offset="0%" stopColor="#F05A28" />
        <stop offset="100%" stopColor="#FBCA0A" />
      </linearGradient>
      <path
        fill="url(#grafanaGrad)"
        d="M342,161.2c-0.6-6.1-1.6-13.1-3.6-20.9c-2-7.7-5-16.2-9.4-25c-4.4-8.8-10.1-17.9-17.5-26.8 c-2.9-3.5-6.1-6.9-9.5-10.2c5.1-20.3-6.2-37.9-6.2-37.9c-19.5-1.2-31.9,6.1-36.5,9.4c-0.8-0.3-1.5-0.7-2.3-1 c-3.3-1.3-6.7-2.6-10.3-3.7c-3.5-1.1-7.1-2.1-10.8-3c-3.7-0.9-7.4-1.6-11.2-2.2c-0.7-0.1-1.3-0.2-2-0.3 c-8.5-27.2-32.9-38.6-32.9-38.6c-27.3,17.3-32.4,41.5-32.4,41.5s-0.1,0.5-0.3,1.4c-1.5,0.4-3,0.9-4.5,1.3c-2.1,0.6-4.2,1.4-6.2,2.2 c-2.1,0.8-4.1,1.6-6.2,2.5c-4.1,1.8-8.2,3.8-12.2,6c-3.9,2.2-7.7,4.6-11.4,7.1c-0.5-0.2-1-0.4-1-0.4c-37.8-14.4-71.3,2.9-71.3,2.9 c-3.1,40.2,15.1,65.5,18.7,70.1c-0.9,2.5-1.7,5-2.5,7.5c-2.8,9.1-4.9,18.4-6.2,28.1c-0.2,1.4-0.4,2.8-0.5,4.2 C18.8,192.7,8.5,228,8.5,228c29.1,33.5,63.1,35.6,63.1,35.6c0,0,0.1-0.1,0.1-0.1c4.3,7.7,9.3,15,14.9,21.9c2.4,2.9,4.8,5.6,7.4,8.3 c-10.6,30.4,1.5,55.6,1.5,55.6c32.4,1.2,53.7-14.2,58.2-17.7c3.2,1.1,6.5,2.1,9.8,2.9c10,2.6,20.2,4.1,30.4,4.5 c2.5,0.1,5.1,0.2,7.6,0.1l1.2,0l0.8,0l1.6,0l1.6-0.1l0,0.1c15.3,21.8,42.1,24.9,42.1,24.9c19.1-20.1,20.2-40.1,20.2-44.4l0,0 c0,0,0-0.1,0-0.3c0-0.4,0-0.6,0-0.6l0,0c0-0.3,0-0.6,0-0.9c4-2.8,7.8-5.8,11.4-9.1c7.6-6.9,14.3-14.8,19.9-23.3 c0.5-0.8,1-1.6,1.5-2.4c21.6,1.2,36.9-13.4,36.9-13.4c-3.6-22.5-16.4-33.5-19.1-35.6l0,0c0,0-0.1-0.1-0.3-0.2 c-0.2-0.1-0.2-0.2-0.2-0.2c0,0,0,0,0,0c-0.1-0.1-0.3-0.2-0.5-0.3c0.1-1.4,0.2-2.7,0.3-4.1c0.2-2.4,0.2-4.9,0.2-7.3l0-1.8l0-0.9 l0-0.5c0-0.6,0-0.4,0-0.6l-0.1-1.5l-0.1-2c0-0.7-0.1-1.3-0.2-1.9c-0.1-0.6-0.1-1.3-0.2-1.9l-0.2-1.9l-0.3-1.9 c-0.4-2.5-0.8-4.9-1.4-7.4c-2.3-9.7-6.1-18.9-11-27.2c-5-8.3-11.2-15.6-18.3-21.8c-7-6.2-14.9-11.2-23.1-14.9 c-8.3-3.7-16.9-6.1-25.5-7.2c-4.3-0.6-8.6-0.8-12.9-0.7l-1.6,0l-0.4,0c-0.1,0-0.6,0-0.5,0l-0.7,0l-1.6,0.1c-0.6,0-1.2,0.1-1.7,0.1 c-2.2,0.2-4.4,0.5-6.5,0.9c-8.6,1.6-16.7,4.7-23.8,9c-7.1,4.3-13.3,9.6-18.3,15.6c-5,6-8.9,12.7-11.6,19.6c-2.7,6.9-4.2,14.1-4.6,21 c-0.1,1.7-0.1,3.5-0.1,5.2c0,0.4,0,0.9,0,1.3l0.1,1.4c0.1,0.8,0.1,1.7,0.2,2.5c0.3,3.5,1,6.9,1.9,10.1c1.9,6.5,4.9,12.4,8.6,17.4"
      />
    </svg>
  );
}

function UptimeKumaLogo({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 640" className={cn('shrink-0', className)} xmlns="http://www.w3.org/2000/svg">
      <g transform="matrix(1 0 0 1 320 320)">
        <linearGradient id="ukGrad" gradientUnits="userSpaceOnUse" x1="259.78" y1="261.15" x2="463.85" y2="456.49">
          <stop stopColor="#5CDD8B" />
          <stop offset="1" stopColor="#86E6A9" />
        </linearGradient>
        <path
          style={{ stroke: 'rgba(242,242,242,0.55)', strokeWidth: 50, fill: 'url(#ukGrad)' }}
          d="M 170.4 -84.36 C 224.1 38.38 224.1 115.34 170.4 146.5 C 89.85 193.24 -120.04 207.49 -180.46 135.64 C -220.74 87.74 -220.74 14.4 -180.46 -84.36 C -139.5 -151.82 -81.29 -185.55 -5.83 -185.55 C 69.64 -185.55 128.38 -151.82 170.4 -84.36 z"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function DesktopWorkspace() {
  const queryClient = useQueryClient();
  const { user, isAdmin } = useAuth();
  const { activeTenant } = useTenant();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [activeTab, setActiveTab] = useState<'principal' | 'pessoal'>('principal');

  // Modais
  const [modalOpen, setModalOpen] = useState(false);
  const [catalogModalOpen, setCatalogModalOpen] = useState(false);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogCategory, setCatalogCategory] = useState<string>('Todos');

  // Form de criação/edição
  const [editingShortcut, setEditingShortcut] = useState<DesktopShortcut | null>(null);
  const [novoNome, setNovoNome] = useState('');
  const [novaUrl, setNovaUrl] = useState('');
  const [novaDescricao, setNovaDescricao] = useState('');
  const [novaCategoria, setNovaCategoria] = useState('Geral');
  const [novoIcone, setNovoIcone] = useState('globe');
  const [isFetchingIcon, setIsFetchingIcon] = useState(false);

  // Menu de contexto
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    shortcut: DesktopShortcut;
  } | null>(null);

  // Buscar atalhos
  const { data: shortcutsData, isLoading } = useQuery({
    queryKey: ['desktop-shortcuts', activeTenant?.id],
    queryFn: () => desktopService.getShortcuts(),
  });

  const principalShortcuts = useMemo(() => shortcutsData?.principal ?? [], [shortcutsData]);
  const personalShortcuts = useMemo(() => shortcutsData?.personal ?? [], [shortcutsData]);

  const currentShortcuts = activeTab === 'principal' ? principalShortcuts : personalShortcuts;

  // Lista de Categorias
  const categories = useMemo(() => {
    const set = new Set<string>();
    currentShortcuts.forEach((s) => s.categoria && set.add(s.categoria));
    return ['todos', ...Array.from(set)];
  }, [currentShortcuts]);

  // Filtro de Atalhos
  const filteredShortcuts = useMemo(() => {
    return currentShortcuts.filter((item) => {
      if (selectedCategory !== 'todos' && item.categoria !== selectedCategory) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.nome.toLowerCase().includes(q) ||
          item.descricao?.toLowerCase().includes(q) ||
          item.categoria?.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [currentShortcuts, selectedCategory, search]);

  // Filtro do Catálogo
  const filteredCatalog = useMemo(() => {
    return PRESET_TOOLS_CATALOG.filter((tool) => {
      if (catalogCategory !== 'Todos' && tool.categoria !== catalogCategory) {
        return false;
      }
      if (catalogSearch.trim()) {
        const q = catalogSearch.toLowerCase().trim();
        return (
          tool.nome.toLowerCase().includes(q) ||
          tool.descricao.toLowerCase().includes(q) ||
          tool.categoria.toLowerCase().includes(q) ||
          tool.tags?.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [catalogCategory, catalogSearch]);

  // Mutations
  const createMutation = useMutation({
    mutationFn: (payload: Partial<DesktopShortcut>) => desktopService.createShortcut(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['desktop-shortcuts'] });
      toast.success('Atalho adicionado com sucesso!');
      setModalOpen(false);
      resetForm();
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || 'Erro ao adicionar atalho');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: Partial<DesktopShortcut> }) =>
      desktopService.updateShortcut(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['desktop-shortcuts'] });
      toast.success('Atalho atualizado com sucesso!');
      setModalOpen(false);
      resetForm();
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || 'Erro ao atualizar atalho');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => desktopService.deleteShortcut(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['desktop-shortcuts'] });
      toast.success('Atalho removido com sucesso!');
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || 'Erro ao remover atalho');
    },
  });

  const resetForm = () => {
    setEditingShortcut(null);
    setNovoNome('');
    setNovaUrl('');
    setNovaDescricao('');
    setNovaCategoria('Geral');
    setNovoIcone('globe');
  };

  const handleOpenEdit = (s: DesktopShortcut) => {
    setEditingShortcut(s);
    setNovoNome(s.nome);
    setNovaUrl(s.url);
    setNovaDescricao(s.descricao || '');
    setNovaCategoria(s.categoria || 'Geral');
    setNovoIcone(s.icone || 'globe');
    setModalOpen(true);
    setContextMenu(null);
  };

  const handleLaunch = (shortcut: DesktopShortcut) => {
    if (shortcut.url) {
      let target = shortcut.url.trim();
      if (!/^https?:\/\//i.test(target)) {
        target = `https://${target}`;
      }
      window.open(target, '_blank', 'noopener,noreferrer');
    }
  };

  const handleAddPreset = (tool: PresetTool) => {
    const isPrincipal = activeTab === 'principal' && isAdmin;
    createMutation.mutate({
      nome: tool.nome,
      url: tool.url,
      descricao: tool.descricao,
      tipo: 'external',
      icone: tool.icone,
      categoria: tool.categoria,
      is_principal: isPrincipal,
    });
  };

  const handleCopyAllToPersonal = () => {
    const toAdd = principalShortcuts.filter(
      (s) => !personalShortcuts.some((p) => p.url === s.url || p.nome === s.nome)
    );
    if (toAdd.length === 0) {
      toast.info('Todos os atalhos corporativos já estão na sua bancada pessoal.');
      return;
    }
    toAdd.forEach((s) => {
      createMutation.mutate({
        nome: s.nome,
        url: s.url,
        descricao: s.descricao,
        tipo: 'external',
        icone: s.icone,
        categoria: s.categoria,
        is_principal: false,
      });
    });
    toast.success(`${toAdd.length} atalho(s) copiados para sua bancada!`);
  };

  // Automação de busca de favicon ao digitar URL
  useEffect(() => {
    if (!novaUrl.trim() || editingShortcut) return;
    const timer = setTimeout(async () => {
      try {
        setIsFetchingIcon(true);
        const res = await desktopService.fetchFavicon(novaUrl.trim());
        if (res && res.faviconUrl) {
          setNovoIcone(res.faviconUrl);
        }
      } catch {
        // fallback silencioso
      } finally {
        setIsFetchingIcon(false);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [novaUrl]);

  // Teclas de atalho (1 a 9, setas, enter)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (modalOpen || catalogModalOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight') {
        setActiveTab('pessoal');
      } else if (e.key === 'ArrowLeft') {
        setActiveTab('principal');
      }

      const num = parseInt(e.key, 10);
      if (!isNaN(num) && num >= 1 && num <= 9) {
        const item = filteredShortcuts[num - 1];
        if (item) {
          e.preventDefault();
          handleLaunch(item);
        }
      } else if (e.key === 'Enter' && filteredShortcuts.length > 0) {
        e.preventDefault();
        handleLaunch(filteredShortcuts[0]);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredShortcuts, modalOpen, catalogModalOpen]);

  // Renderizar Ícones
  const renderAppIcon = (shortcut: DesktopShortcut) => {
    const icone = (shortcut.icone || '').trim();
    if (icone === 'zabbix') return <ZabbixLogo className="w-12 h-12" />;
    if (icone === 'grafana') return <GrafanaLogo className="w-12 h-12" />;
    if (icone === 'uptime') return <UptimeKumaLogo className="w-12 h-12" />;

    if (icone.startsWith('http://') || icone.startsWith('https://') || icone.startsWith('data:')) {
      return (
        <img
          src={icone}
          alt={shortcut.nome}
          className="w-12 h-12 object-contain rounded-xl p-1 bg-white/10 drop-shadow-sm"
          onError={(e) => {
            (e.currentTarget as HTMLElement).style.display = 'none';
          }}
        />
      );
    }

    return <Globe className="w-10 h-10 text-sky-500" />;
  };

  return (
    <div className="space-y-6">
      {/* Barra de Topo do Workspace: Alternador de Área & Ações */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('principal')}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border',
              activeTab === 'principal'
                ? 'bg-sky-50 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 border-sky-300 dark:border-sky-800 shadow-xs'
                : 'bg-transparent text-slate-600 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800'
            )}
          >
            <Building2 className="w-4 h-4" />
            <span>Área da Empresa</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 font-semibold">
              {principalShortcuts.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('pessoal')}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border',
              activeTab === 'pessoal'
                ? 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border-indigo-300 dark:border-indigo-800 shadow-xs'
                : 'bg-transparent text-slate-600 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800'
            )}
          >
            <UserIcon className="w-4 h-4" />
            <span>Minha Bancada</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 font-semibold">
              {personalShortcuts.length}
            </span>
          </button>
        </div>

        {/* Botões de Ação */}
        <div className="flex items-center gap-2">
          {activeTab === 'pessoal' && principalShortcuts.length > 0 && (
            <button
              onClick={handleCopyAllToPersonal}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Copiar da Empresa</span>
            </button>
          )}

          <button
            onClick={() => setCatalogModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white shadow-sm shadow-sky-500/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Explorar Catálogo</span>
          </button>

          {(isAdmin || activeTab === 'pessoal') && (
            <button
              onClick={() => {
                resetForm();
                setModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 transition-all cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Atalho</span>
            </button>
          )}
        </div>
      </div>

      {/* Barra de Busca e Categorias */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar aplicativo ou ferramenta corporativa... (pressione 1-9 para abrir)"
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-xs"
          />
        </div>

        {/* Categorias */}
        {categories.length > 2 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer',
                  selectedCategory === cat
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                )}
              >
                {cat === 'todos' ? 'Todas as Categorias' : cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grid de Aplicativos */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
          <span className="text-xs">Carregando aplicativos...</span>
        </div>
      ) : filteredShortcuts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-8">
          <Globe className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-3" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
            Nenhum aplicativo encontrado
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
            {search
              ? 'Tente buscar com outros termos ou selecione outra categoria.'
              : 'Clique em "Explorar Catálogo" ou "Novo Atalho" para começar a montar o portal.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredShortcuts.map((shortcut, index) => (
            <div
              key={shortcut.id}
              onClick={() => handleLaunch(shortcut)}
              onContextMenu={(e) => {
                e.preventDefault();
                setContextMenu({ x: e.clientX, y: e.clientY, shortcut });
              }}
              className="group relative flex flex-col items-center text-center p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800/80 hover:border-sky-500 dark:hover:border-sky-500 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer select-none"
            >
              {/* Badge Numérico para Teclado (1 a 9) */}
              {index < 9 && (
                <span className="absolute top-2.5 left-2.5 w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  {index + 1}
                </span>
              )}

              {/* Ações Rápidas no Hover */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity"
              >
                {(isAdmin || !shortcut.is_principal) && (
                  <button
                    onClick={() => handleOpenEdit(shortcut)}
                    title="Editar"
                    className="p-1 rounded-md text-slate-400 hover:text-sky-600 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                )}
                {(isAdmin || !shortcut.is_principal) && (
                  <button
                    onClick={() => deleteMutation.mutate(shortcut.id)}
                    title="Excluir"
                    className="p-1 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Ícone */}
              <div className="h-16 w-16 flex items-center justify-center my-2 group-hover:scale-105 transition-transform">
                {renderAppIcon(shortcut)}
              </div>

              {/* Nome & Categoria */}
              <div className="w-full mt-2">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {shortcut.nome}
                </h4>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                  {shortcut.categoria || 'Geral'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Explorar Catálogo Pré-Pronto */}
      {catalogModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-sky-500" />
                  Catálogo Global de Ferramentas Corporativas
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Adicione ferramentas corporativas prontas para sua empresa ou bancada com 1 clique
                </p>
              </div>
              <button
                onClick={() => setCatalogModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filtros do Catálogo */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="text"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="Buscar por nome, tag ou finalidade (ex: ERP, notas fiscais, zabbix, CRM...)"
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <select
                value={catalogCategory}
                onChange={(e) => setCatalogCategory(e.target.value)}
                className="py-2 px-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
              >
                {PRESET_CATALOG_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Lista do Catálogo */}
            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredCatalog.slice(0, 48).map((tool) => (
                <div
                  key={tool.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-500 transition-all flex flex-col justify-between gap-3 shadow-2xs"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={tool.icone}
                      alt={tool.nome}
                      className="w-10 h-10 rounded-xl object-contain bg-slate-50 dark:bg-slate-800 p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {tool.nome}
                      </h4>
                      <span className="text-[10px] font-semibold text-sky-600 dark:text-sky-400 block truncate">
                        {tool.categoria}
                      </span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                        {tool.descricao}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      handleAddPreset(tool);
                      setCatalogModalOpen(false);
                    }}
                    className="w-full py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/60 dark:hover:bg-sky-900 text-sky-600 dark:text-sky-400 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Adicionar ao Workspace</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Adicionar ou Editar Atalho Manual */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {editingShortcut ? 'Editar Atalho' : 'Novo Atalho'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (editingShortcut) {
                  updateMutation.mutate({
                    id: editingShortcut.id,
                    payload: {
                      nome: novoNome,
                      url: novaUrl,
                      descricao: novaDescricao,
                      categoria: novaCategoria,
                      icone: novoIcone,
                    },
                  });
                } else {
                  createMutation.mutate({
                    nome: novoNome,
                    url: novaUrl,
                    descricao: novaDescricao,
                    categoria: novaCategoria,
                    icone: novoIcone,
                    is_principal: activeTab === 'principal' && isAdmin,
                  });
                }
              }}
              className="space-y-3.5"
            >
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nome do Aplicativo
                </label>
                <input
                  type="text"
                  value={novoNome}
                  onChange={(e) => setNovoNome(e.target.value)}
                  required
                  placeholder="Ex: ERP Corporativo, Portal de Notas..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  URL de Acesso
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={novaUrl}
                    onChange={(e) => setNovaUrl(e.target.value)}
                    required
                    placeholder="https://app.empresa.com.br"
                    className="w-full pl-3 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  {isFetchingIcon && (
                    <Loader2 className="w-4 h-4 animate-spin text-sky-500 absolute right-2.5 top-2.5" />
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Categoria
                </label>
                <input
                  type="text"
                  value={novaCategoria}
                  onChange={(e) => setNovaCategoria(e.target.value)}
                  placeholder="Ex: Gestão, Suporte, TI, Finanças..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Descrição (Opcional)
                </label>
                <textarea
                  value={novaDescricao}
                  onChange={(e) => setNovaDescricao(e.target.value)}
                  rows={2}
                  placeholder="Breve finalidade do atalho..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-sm shadow-sky-600/20 cursor-pointer disabled:opacity-50"
                >
                  {editingShortcut ? 'Salvar Alterações' : 'Criar Atalho'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Menu de Contexto (Botão Direito) */}
      {contextMenu && (
        <div
          style={{ top: contextMenu.y, left: contextMenu.x }}
          className="fixed z-50 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-1.5 space-y-1 animate-in fade-in"
          onClick={() => setContextMenu(null)}
        >
          <button
            onClick={() => handleLaunch(contextMenu.shortcut)}
            className="w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 text-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 text-sky-500" />
            <span>Abrir Aplicativo</span>
          </button>

          <button
            onClick={() => {
              navigator.clipboard.writeText(contextMenu.shortcut.url);
              toast.success('Link copiado!');
            }}
            className="w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 text-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-slate-400" />
            <span>Copiar Link</span>
          </button>

          {(isAdmin || !contextMenu.shortcut.is_principal) && (
            <button
              onClick={() => handleOpenEdit(contextMenu.shortcut)}
              className="w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5 text-indigo-500" />
              <span>Editar</span>
            </button>
          )}

          {(isAdmin || !contextMenu.shortcut.is_principal) && (
            <button
              onClick={() => deleteMutation.mutate(contextMenu.shortcut.id)}
              className="w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/40 text-red-600 flex items-center gap-2 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Excluir</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
