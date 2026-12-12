import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  KeyRound,
  Layers,
  Building2,
  User,
  ExternalLink,
  Copy,
  Star,
  X,
  Command,
  ShieldCheck,
  Plus,
  Clock,
} from 'lucide-react';
import { toast } from 'sonner';
import type { DesktopShortcut } from '../types';
import { credentialService } from '../services/credentialService';

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  principalShortcuts: DesktopShortcut[];
  personalShortcuts: DesktopShortcut[];
  favoriteIds: Set<number>;
  isAuthenticated: boolean;
  onLaunch: (shortcut: DesktopShortcut) => void;
  onSwitchWorkspace: (view: 'principal' | 'pessoal') => void;
  onToggleFavorite: (id: number) => void;
  renderPreviewIcon: (icone: string) => React.ReactNode;
  recentIds?: number[];
  onlyFavorites?: boolean;
  onToggleOnlyFavorites?: () => void;
  onCreateShortcut?: () => void;
}

export function CommandPaletteModal({
  open,
  onClose,
  principalShortcuts,
  personalShortcuts,
  favoriteIds,
  isAuthenticated,
  onLaunch,
  onSwitchWorkspace,
  onToggleFavorite,
  renderPreviewIcon,
  recentIds = [],
  onlyFavorites = false,
  onToggleOnlyFavorites,
  onCreateShortcut,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const recentSet = useMemo(() => new Set(recentIds), [recentIds]);

  const allShortcuts = useMemo(() => {
    const merged = [...personalShortcuts, ...principalShortcuts];
    const recentOrder = new Map(recentIds.map((id, i) => [id, i]));
    return merged.sort((a, b) => {
      const aRec = recentOrder.has(a.id) ? recentOrder.get(a.id)! : Infinity;
      const bRec = recentOrder.has(b.id) ? recentOrder.get(b.id)! : Infinity;
      if (aRec !== bRec) return aRec - bRec;
      const aFav = favoriteIds.has(a.id) ? 1 : 0;
      const bFav = favoriteIds.has(b.id) ? 1 : 0;
      if (aFav !== bFav) return bFav - aFav;
      return (a.nome || '').localeCompare(b.nome || '');
    });
  }, [principalShortcuts, personalShortcuts, favoriteIds, recentIds]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allShortcuts.slice(0, 14);
    return allShortcuts
      .filter((s) => {
        return (
          s.nome.toLowerCase().includes(q) ||
          (s.url || '').toLowerCase().includes(q) ||
          (s.descricao || '').toLowerCase().includes(q) ||
          (s.grupo || '').toLowerCase().includes(q) ||
          (s.categoria || '').toLowerCase().includes(q)
        );
      })
      .slice(0, 18);
  }, [allShortcuts, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (results.length > 0 ? (i + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (results.length > 0 ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        onLaunch(results[activeIndex]);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, onLaunch, onClose]);

  if (!open) return null;

  const handleQuickCopy = async (
    e: React.MouseEvent,
    shortcut: DesktopShortcut,
    field: 'login' | 'password' | 'totp'
  ) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error('Faça login para acessar o cofre.');
      return;
    }
    try {
      const data = await credentialService.getByShortcut(shortcut.id);
      const cred = data.personal || data.shared;
      if (!cred) {
        toast.info('Nenhuma credencial salva neste atalho.');
        return;
      }
      const value = field === 'login' ? cred.login : field === 'password' ? cred.password : cred.totpCode || '';
      if (!value) {
        toast.info(field === 'totp' ? 'Nenhum código 2FA salvo.' : `Campo ${field} vazio.`);
        return;
      }
      await navigator.clipboard.writeText(value);
      if (field === 'password' || field === 'totp') {
        const copiedSecret = value;
        window.setTimeout(async () => {
          try {
            const current = await navigator.clipboard.readText();
            if (current === copiedSecret) {
              await navigator.clipboard.writeText('');
            }
          } catch {
            // Clipboard read permission may be unavailable
          }
        }, 30_000);
      }
      if (field === 'login' || field === 'password') {
        credentialService.logCopy({ shortcutId: shortcut.id, scope: cred.scope, field });
      }
      toast.success(
        field === 'login'
          ? `Login de "${shortcut.nome}" copiado!`
          : field === 'password'
          ? `Senha de "${shortcut.nome}" copiada! (limpeza em 30s)`
          : `Código 2FA (${value}) copiado! (limpeza em 30s)`
      );
    } catch {
      toast.error('Não foi possível acessar a credencial.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center pt-[10vh] bg-slate-950/75 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-slate-900/95 border border-sky-400/30 shadow-2xl shadow-black/80 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra de busca */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3">
          <Search className="w-5 h-5 text-sky-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar em todos os apps (Empresa + Pessoal), categorias ou domínios..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono text-slate-400">
            ESC
          </kbd>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Atalhos rápidos de navegação e ações */}
        <div className="px-5 py-2 border-b border-white/5 bg-slate-950/50 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                onSwitchWorkspace('principal');
                onClose();
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 font-semibold cursor-pointer"
            >
              <Building2 className="w-3 h-3" />
              <span>Área Compartilhada</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onSwitchWorkspace('pessoal');
                onClose();
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 font-semibold cursor-pointer"
            >
              <User className="w-3 h-3" />
              <span>Área Pessoal</span>
            </button>
            {onToggleOnlyFavorites && (
              <button
                type="button"
                onClick={() => {
                  onToggleOnlyFavorites();
                  onClose();
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                  onlyFavorites
                    ? 'bg-amber-500/25 text-amber-200 border border-amber-400/40'
                    : 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-300'
                }`}
              >
                <Star className={`w-3 h-3 ${onlyFavorites ? 'fill-current' : ''}`} />
                <span>{onlyFavorites ? 'Mostrar todos' : 'Apenas favoritos'}</span>
              </button>
            )}
            {onCreateShortcut && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCreateShortcut();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-semibold cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>Novo atalho</span>
              </button>
            )}
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-slate-500">
            <Command className="w-3 h-3" /> ↑↓ navegar • Enter abrir
          </span>
        </div>

        {/* Resultados */}
        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {results.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500">
              Nenhum atalho encontrado para &quot;{query}&quot;.
            </div>
          ) : (
            results.map((s, idx) => {
              const isActive = idx === activeIndex;
              const isFav = favoriteIds.has(s.id);
              const hasCred = Boolean(s.has_personal_credential || s.has_shared_credential);

              return (
                <div
                  key={s.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onLaunch(s);
                    onClose();
                  }}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl cursor-pointer transition-all ${
                    isActive
                      ? 'bg-sky-500/20 border border-sky-400/40 text-white'
                      : 'border border-transparent hover:bg-white/5 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-slate-950/70 border border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                      {renderPreviewIcon(s.icone || 'globe')}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold truncate">{s.nome}</span>
                        {!query.trim() && recentSet.has(s.id) && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 text-[9px] font-bold">
                            <Clock className="w-2.5 h-2.5" />
                            Recente
                          </span>
                        )}
                        {s.tipo === 'tab_group' && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 text-[9px] font-bold">
                            <Layers className="w-2.5 h-2.5" />
                            {s.urls?.length || 1}
                          </span>
                        )}
                        {hasCred && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 text-[9px] font-bold">
                            <KeyRound className="w-2.5 h-2.5" />
                            Cofre
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
                        <span className={s.is_principal ? 'text-sky-400' : 'text-purple-400'}>
                          {s.is_principal ? 'Empresa' : 'Pessoal'}
                        </span>
                        <span>•</span>
                        <span>{s.grupo || 'Geral'}</span>
                        <span>/</span>
                        <span>{s.categoria || 'Geral'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {hasCred && isAuthenticated && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => handleQuickCopy(e, s, 'login')}
                          className="px-2 py-1 rounded-lg bg-white/5 hover:bg-sky-500/25 text-slate-300 hover:text-white text-[10px] font-semibold flex items-center gap-1 cursor-pointer"
                          title="Copiar Login"
                        >
                          <Copy className="w-3 h-3" />
                          <span className="hidden sm:inline">User</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleQuickCopy(e, s, 'password')}
                          className="px-2 py-1 rounded-lg bg-white/5 hover:bg-cyan-500/25 text-cyan-300 hover:text-white text-[10px] font-semibold flex items-center gap-1 cursor-pointer"
                          title="Copiar Senha"
                        >
                          <KeyRound className="w-3 h-3" />
                          <span className="hidden sm:inline">Senha</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleQuickCopy(e, s, 'totp')}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-emerald-500/25 text-emerald-300 hover:text-white cursor-pointer"
                          title="Copiar Código 2FA (TOTP)"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(s.id);
                      }}
                      className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                        isFav ? 'text-amber-400 hover:bg-amber-500/15' : 'text-slate-500 hover:text-amber-300 hover:bg-white/10'
                      }`}
                      title={isFav ? 'Remover dos Favoritos' : 'Fixar nos Favoritos'}
                    >
                      <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-amber-400' : ''}`} />
                    </button>
                    <span className="p-1.5 text-slate-500">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
