import React, { useMemo, useRef, useState } from 'react';
import {
  X,
  Upload,
  Search,
  CheckSquare,
  Square,
  Folder,
  Globe,
  Building2,
  User,
  Loader2,
  FileCode2,
  CheckCircle2,
} from 'lucide-react';
import { toast } from 'sonner';
import { parseChromeBookmarksFile, type ChromeBookmarkItem } from '../utils/chromeBookmarksParser';
import { desktopService } from '../services/desktopService';
import type { DesktopShortcut } from '../types';

interface ChromeImportModalProps {
  open: boolean;
  onClose: () => void;
  isAdmin: boolean;
  authenticated: boolean;
  defaultTarget: 'principal' | 'pessoal';
  principalShortcuts: DesktopShortcut[];
  personalShortcuts: DesktopShortcut[];
  onImported: () => Promise<void> | void;
}

export function ChromeImportModal({
  open,
  onClose,
  isAdmin,
  authenticated,
  defaultTarget,
  principalShortcuts,
  personalShortcuts,
  onImported,
}: ChromeImportModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [targetArea, setTargetArea] = useState<'principal' | 'pessoal'>(
    isAdmin ? defaultTarget : 'pessoal'
  );
  const [items, setItems] = useState<ChromeBookmarkItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [fileName, setFileName] = useState('');
  const [search, setSearch] = useState('');
  const [selectedFolder, setSelectedFolder] = useState<string>('ALL');
  const [importGroupName, setImportGroupName] = useState('Favoritos Chrome');
  const [skipDuplicates, setSkipDuplicates] = useState(true);
  const [isImporting, setIsImporting] = useState(false);
  const [isResolvingFavicons, setIsResolvingFavicons] = useState(false);
  const [faviconProgress, setFaviconProgress] = useState({ done: 0, total: 0 });
  const skipFaviconRef = useRef(false);

  const existingUrls = useMemo(() => {
    const list = targetArea === 'principal' ? principalShortcuts : personalShortcuts;
    return new Set(list.map((s) => s.url.trim().replace(/\/+$/, '').toLowerCase()));
  }, [targetArea, principalShortcuts, personalShortcuts]);

  const folders = useMemo(() => {
    const set = new Set(items.map((i) => i.categoria));
    return ['ALL', ...Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'))];
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedFolder !== 'ALL' && item.categoria !== selectedFolder) return false;
      if (q && !item.nome.toLowerCase().includes(q) && !item.url.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [items, selectedFolder, search]);

  if (!open) return null;

  const isDuplicate = (url: string) =>
    existingUrls.has(url.trim().replace(/\/+$/, '').toLowerCase());

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseChromeBookmarksFile(text, file.name);
      if (parsed.length === 0) {
        toast.error('Nenhum favorito HTTP/HTTPS encontrado neste arquivo.');
        return;
      }

      setFileName(file.name);
      setSelectedFolder('ALL');
      setSearch('');
      skipFaviconRef.current = false;
      setIsResolvingFavicons(true);
      setFaviconProgress({ done: 0, total: parsed.length });

      const resolved = [...parsed];
      const CONCURRENCY = 6;
      let cursor = 0;

      const resolveOne = async (idx: number) => {
        const item = resolved[idx];
        if (!item.icone.startsWith('data:image/')) {
          try {
            const timeoutPromise = new Promise<null>((resolve) =>
              setTimeout(() => resolve(null), 3500)
            );
            const res = await Promise.race([
              desktopService.fetchFavicon(item.url),
              timeoutPromise,
            ]);
            if (res && res.faviconUrl) {
              resolved[idx] = { ...item, icone: res.faviconUrl };
            }
          } catch {
            // mantém o favicon padrão do domínio
          }
        }
        setFaviconProgress((prev) => ({ done: prev.done + 1, total: prev.total }));
      };

      const workers = Array.from({ length: Math.min(CONCURRENCY, parsed.length) }, async () => {
        while (cursor < parsed.length && !skipFaviconRef.current) {
          const idx = cursor++;
          await resolveOne(idx);
        }
      });

      await Promise.all(workers);

      setItems(resolved);
      setIsResolvingFavicons(false);

      const initialSelected = new Set<string>();
      for (const item of resolved) {
        if (!skipDuplicates || !isDuplicate(item.url)) {
          initialSelected.add(item.id);
        }
      }
      setSelectedIds(initialSelected);
      toast.success(`${resolved.length} favoritos carregados de ${file.name}`);
    } catch {
      setIsResolvingFavicons(false);
      toast.error('Não foi possível ler o arquivo de favoritos do Chrome.');
    }
  };

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAllFiltered = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const item of filteredItems) {
        if (!skipDuplicates || !isDuplicate(item.url)) {
          next.add(item.id);
        }
      }
      return next;
    });
  };

  const clearFiltered = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const item of filteredItems) {
        next.delete(item.id);
      }
      return next;
    });
  };

  const itemsToImport = items.filter(
    (item) => selectedIds.has(item.id) && (!skipDuplicates || !isDuplicate(item.url))
  );

  const handleImport = async () => {
    if (itemsToImport.length === 0) {
      toast.error('Selecione pelo menos um favorito novo para importar.');
      return;
    }

    setIsImporting(true);
    try {
      const groupFinal = (importGroupName.trim() || 'Favoritos Chrome').slice(0, 64);
      const payload = itemsToImport.map(({ nome, url, categoria, icone }) => ({
        nome,
        url,
        grupo: groupFinal,
        categoria,
        icone,
      }));
      const res = await desktopService.importShortcuts(
        payload,
        targetArea === 'principal',
        authenticated
      );
      toast.success(`${res.count} favoritos importados com sucesso!`);
      await onImported();
      setItems([]);
      setSelectedIds(new Set());
      setFileName('');
      onClose();
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Erro ao importar favoritos.');
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl border border-cyan-400/30 bg-slate-900 text-white shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 bg-gradient-to-r from-[#071530] via-[#0b234d] to-[#081a3a] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Importar Favoritos do Google Chrome</h3>
              <p className="text-xs text-slate-300">
                Envie o arquivo HTML exportado pelo Chrome (ou o arquivo Bookmarks JSON)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Destino */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Destino dos Favoritos:
            </span>
            <div className="flex items-center gap-2">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setTargetArea('principal')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                    targetArea === 'principal'
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Área Compartilhada</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setTargetArea('pessoal')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                  targetArea === 'pessoal'
                    ? 'bg-indigo-500/20 border-indigo-400 text-indigo-200'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Área Pessoal</span>
              </button>
            </div>
          </div>

          {/* Upload Area */}
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFileChange(e.dataTransfer.files?.[0]);
            }}
            className="p-5 rounded-2xl border-2 border-dashed border-cyan-400/35 bg-slate-950/50 hover:bg-slate-950/80 hover:border-cyan-400/70 transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".html,.htm,.json"
              className="hidden"
              onChange={(e) => handleFileChange(e.target.files?.[0])}
            />
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                <FileCode2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  {fileName ? `Arquivo: ${fileName}` : 'Clique ou arraste o arquivo de favoritos aqui'}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  No Google Chrome: <span className="text-slate-200 font-semibold">Ctrl+Shift+O</span> → menu{' '}
                  <span className="text-slate-200 font-semibold">⋮</span> →{' '}
                  <span className="text-cyan-300 font-semibold">Exportar favoritos</span> (.html)
                </p>
              </div>
            </div>
            <span className="px-3.5 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-xs font-bold text-cyan-200 shrink-0">
              Selecionar Arquivo
            </span>
          </div>

          {/* Barra de Carregamento de Favicons antes de exibir a configuração */}
          {isResolvingFavicons && (
            <div className="p-6 rounded-2xl border border-cyan-400/30 bg-slate-950/70 space-y-4 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-cyan-400 mx-auto" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-white">
                  Buscando favicons oficiais dos favoritos...
                </p>
                <p className="text-xs text-slate-400">
                  {faviconProgress.done} de {faviconProgress.total} processados (
                  {faviconProgress.total > 0
                    ? Math.round((faviconProgress.done / faviconProgress.total) * 100)
                    : 0}
                  %)
                </p>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-200"
                  style={{
                    width: `${
                      faviconProgress.total > 0
                        ? Math.round((faviconProgress.done / faviconProgress.total) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  skipFaviconRef.current = true;
                }}
                className="px-3.5 py-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                Pular busca restante
              </button>
            </div>
          )}

          {/* Preview & Selection */}
          {!isResolvingFavicons && items.length > 0 && (
            <div className="space-y-3">
              {/* Nome do Setor / Categoria Pai exclusivo para esta importação */}
              <div className="p-3.5 rounded-2xl border border-cyan-400/25 bg-cyan-500/10 space-y-1.5">
                <label className="block text-xs font-bold text-cyan-200">
                  {targetArea === 'principal'
                    ? 'Novo Setor para esta importação:'
                    : 'Nova Categoria para esta importação:'}
                </label>
                <input
                  type="text"
                  value={importGroupName}
                  onChange={(e) => setImportGroupName(e.target.value)}
                  placeholder="Ex: Favoritos Chrome"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-cyan-400/30 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <p className="text-[11px] text-slate-300">
                  {targetArea === 'principal'
                    ? 'Os favoritos serão agrupados neste Setor, e as pastas do Chrome serão criadas como Categorias dentro dele.'
                    : 'Os favoritos serão agrupados nesta Categoria, e as pastas do Chrome serão criadas como Subcategorias dentro dela.'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filtrar favoritos por nome ou URL..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950/70 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <select
                  value={selectedFolder}
                  onChange={(e) => setSelectedFolder(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-950/70 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  {folders.map((folder) => (
                    <option key={folder} value={folder}>
                      {folder === 'ALL' ? `Todas as pastas (${items.length})` : folder}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={selectAllFiltered}
                    className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold cursor-pointer"
                  >
                    Selecionar visíveis
                  </button>
                  <button
                    type="button"
                    onClick={clearFiltered}
                    className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white font-semibold cursor-pointer"
                  >
                    Desmarcar visíveis
                  </button>
                </div>

                <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={skipDuplicates}
                    onChange={(e) => setSkipDuplicates(e.target.checked)}
                    className="rounded border-white/20 bg-slate-950 text-cyan-500"
                  />
                  <span>Ignorar URLs já cadastradas</span>
                </label>
              </div>

              <div className="max-h-72 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/60 divide-y divide-white/5">
                {filteredItems.map((item) => {
                  const dup = isDuplicate(item.url);
                  const disabled = skipDuplicates && dup;
                  const checked = selectedIds.has(item.id) && !disabled;

                  return (
                    <div
                      key={item.id}
                      onClick={() => !disabled && toggleItem(item.id)}
                      className={`px-3.5 py-2.5 flex items-center gap-3 transition-colors ${
                        disabled
                          ? 'opacity-45 cursor-not-allowed'
                          : 'hover:bg-white/5 cursor-pointer'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-cyan-400 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-500 shrink-0" />
                      )}

                      <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                        {item.icone && item.icone !== 'globe' ? (
                          <img
                            src={item.icone}
                            alt=""
                            className="w-4 h-4 object-contain"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <Globe className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-white truncate">
                            {item.nome || <span className="italic text-slate-400">(Sem nome)</span>}
                          </span>
                          {dup && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                              Já existe
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 truncate">{item.url}</p>
                      </div>

                      <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-medium text-slate-300 shrink-0 max-w-[140px] truncate">
                        <Folder className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span className="truncate">{item.categoria}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-slate-950/60 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-400">
            {items.length > 0 ? (
              <span>
                <strong className="text-cyan-300">{itemsToImport.length}</strong> favorito(s) pronto(s) para importar
              </span>
            ) : (
              <span>Suporta arquivos .html (Exportar favoritos) e .json (Bookmarks)</span>
            )}
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              disabled={isImporting || itemsToImport.length === 0}
              onClick={handleImport}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold text-white shadow-lg shadow-cyan-500/25 flex items-center gap-1.5 cursor-pointer"
            >
              {isImporting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Importando...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Importar {itemsToImport.length > 0 ? `(${itemsToImport.length})` : ''}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
