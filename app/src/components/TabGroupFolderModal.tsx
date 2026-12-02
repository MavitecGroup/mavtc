import { Layers, ExternalLink, Pencil, X, KeyRound, Trash2 } from 'lucide-react';
import type { DesktopShortcut } from '../types';

interface TabGroupFolderModalProps {
  folder: DesktopShortcut | null;
  allShortcuts: DesktopShortcut[];
  canEdit: boolean;
  onClose: () => void;
  onLaunch: (shortcut: DesktopShortcut) => void;
  onEdit: (shortcut: DesktopShortcut) => void;
  onRemoveItem?: (folder: DesktopShortcut, index: number) => void;
  renderPreviewIcon: (icone: string) => React.ReactNode;
  extractDomain: (url: string) => string;
}

export function TabGroupFolderModal({
  folder,
  allShortcuts,
  canEdit,
  onClose,
  onLaunch,
  onEdit,
  onRemoveItem,
  renderPreviewIcon,
  extractDomain,
}: TabGroupFolderModalProps) {
  if (!folder) return null;

  return (
    <div
      className="fixed inset-0 z-[65] flex items-center justify-center bg-slate-950/75 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-slate-900/95 border border-indigo-400/30 shadow-2xl shadow-black/70 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4 bg-gradient-to-r from-indigo-500/15 via-slate-900 to-slate-900">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-indigo-500/20 border border-indigo-400/35 flex items-center justify-center shrink-0">
              {renderPreviewIcon(folder.icone || 'layers')}
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold text-white truncate flex items-center gap-2">
                <span>{folder.nome}</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-500/25 border border-indigo-400/40 text-[10px] font-bold text-indigo-200">
                  <Layers className="w-3 h-3" />
                  {folder.urls?.length || 0}
                </span>
              </h3>
              <p className="text-xs text-slate-400 truncate">
                {folder.descricao || 'Clique em um atalho para abrir individualmente ou abra todos de uma vez.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const target = folder;
                onClose();
                onLaunch(target);
              }}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Abrir Todos</span>
            </button>
            {canEdit && (
              <button
                type="button"
                onClick={() => {
                  const target = folder;
                  onClose();
                  onEdit(target);
                }}
                className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                title="Editar pasta"
              >
                <Pencil className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Fechar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 max-h-[65vh] overflow-y-auto">
          {Array.isArray(folder.urls) && folder.urls.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {folder.urls.map((item, idx) => {
                const linked = item.shortcutId
                  ? allShortcuts.find((s) => s.id === item.shortcutId)
                  : allShortcuts.find(
                      (s) =>
                        s.tipo !== 'tab_group' &&
                        s.url &&
                        item.url &&
                        s.url.trim().toLowerCase() === item.url.trim().toLowerCase()
                    );

                const displayName = item.nome || linked?.nome || extractDomain(item.url) || `Atalho ${idx + 1}`;
                const domain = extractDomain(item.url);
                const hasCred = Boolean(linked?.has_personal_credential || linked?.has_shared_credential);
                const iconSource =
                  linked?.icone ||
                  (domain
                    ? `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(`https://${domain}`)}&size=256`
                    : 'globe');

                return (
                  <div
                    key={`${item.url}-${idx}`}
                    onClick={() => {
                      if (linked) {
                        onLaunch(linked);
                        return;
                      }
                      let targetUrl = (item.url || '').trim();
                      if (!targetUrl) return;
                      if (!targetUrl.startsWith('/') && !/^https?:\/\//i.test(targetUrl)) {
                        targetUrl = `https://${targetUrl}`;
                      }
                      window.open(targetUrl, '_blank', 'noopener,noreferrer');
                    }}
                    className="group relative flex flex-col items-center text-center p-3.5 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-indigo-500/15 hover:border-indigo-400/50 transition-all cursor-pointer"
                    title={item.url}
                  >
                    {hasCred && (
                      <span
                        className="absolute top-2 left-2 inline-flex items-center justify-center w-4 h-4 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300"
                        title="Possui credencial salva (auto-login)"
                      >
                        <KeyRound className="w-2.5 h-2.5" />
                      </span>
                    )}
                    {canEdit && onRemoveItem && folder.urls!.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveItem(folder, idx);
                        }}
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 rounded-lg bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white transition-all cursor-pointer"
                        title="Remover da pasta"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                    <div className="w-12 h-12 rounded-2xl bg-slate-950/60 border border-white/10 flex items-center justify-center mb-2.5 overflow-hidden group-hover:scale-105 transition-transform">
                      {renderPreviewIcon(iconSource)}
                    </div>
                    <span className="text-xs font-semibold text-slate-100 group-hover:text-white line-clamp-2 leading-snug w-full">
                      {displayName}
                    </span>
                    {domain && (
                      <span className="text-[10px] text-slate-500 truncate w-full mt-0.5">{domain}</span>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-xs text-slate-400 py-8">
              Esta pasta ainda não possui atalhos configurados.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
