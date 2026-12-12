import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  X,
  KeyRound,
  Eye,
  EyeOff,
  Copy,
  Check,
  ShieldCheck,
  Building2,
  User as UserIcon,
  Wand2,
  Trash2,
  Loader2,
  History,
  Lock,
} from 'lucide-react';
import { credentialService } from '@/services/credentialService';
import { userService } from '@/services/userService';
import { useAuth } from '@/store/AuthContext';
import type { DesktopShortcut } from '@/types';
import { cn } from '@/lib/utils';

interface ShortcutCredentialModalProps {
  shortcut: DesktopShortcut | null;
  initialMode: 'view' | 'edit';
  onClose: () => void;
}

function evaluatePasswordStrength(pw: string): {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  barClass: string;
  textClass: string;
} {
  if (!pw) {
    return { score: 0, label: '', barClass: 'bg-slate-700', textClass: 'text-slate-400' };
  }
  let points = 0;
  if (pw.length >= 8) points++;
  if (pw.length >= 12) points++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) points++;
  if (/\d/.test(pw)) points++;
  if (/[^A-Za-z0-9]/.test(pw)) points++;

  if (points <= 2) {
    return { score: 1, label: 'Fraca', barClass: 'bg-rose-500', textClass: 'text-rose-400' };
  }
  if (points === 3) {
    return { score: 2, label: 'Média', barClass: 'bg-amber-500', textClass: 'text-amber-400' };
  }
  if (points === 4) {
    return { score: 3, label: 'Forte', barClass: 'bg-sky-500', textClass: 'text-sky-400' };
  }
  return { score: 4, label: 'Excelente', barClass: 'bg-emerald-500', textClass: 'text-emerald-400' };
}

function generateStrongPassword(length = 16): string {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghijkmnopqrstuvwxyz';
  const digits = '23456789';
  const symbols = '!@#$%&*_-+=';
  const all = upper + lower + digits + symbols;

  const array = new Uint32Array(length);
  crypto.getRandomValues(array);

  const chars = [
    upper[array[0] % upper.length],
    lower[array[1] % lower.length],
    digits[array[2] % digits.length],
    symbols[array[3] % symbols.length],
  ];
  for (let i = 4; i < length; i++) {
    chars.push(all[array[i] % all.length]);
  }
  // Shuffle deterministically with crypto random values
  const shuffle = new Uint32Array(chars.length);
  crypto.getRandomValues(shuffle);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = shuffle[i] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

const ACTION_LABELS: Record<string, string> = {
  VIEW: 'Visualizou',
  COPY_PASSWORD: 'Copiou senha',
  COPY_LOGIN: 'Copiou login',
  CREATE: 'Criou',
  UPDATE: 'Atualizou',
  DELETE: 'Removeu',
};

export function ShortcutCredentialModal({
  shortcut,
  initialMode,
  onClose,
}: ShortcutCredentialModalProps) {
  const { user, isAdmin } = useAuth();
  const queryClient = useQueryClient();

  const [mode, setMode] = useState<'view' | 'edit'>(initialMode);
  const [activeTab, setActiveTab] = useState<'personal' | 'shared' | 'audit'>('personal');
  const [targetUserId, setTargetUserId] = useState<string>('');
  const [showPassword, setShowPassword] = useState(false);
  const [copiedField, setCopiedField] = useState<'login' | 'password' | 'extraCode' | 'totp' | null>(null);

  // Form states
  const [extraCode, setExtraCode] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [totpSecret, setTotpSecret] = useState('');
  const [comments, setComments] = useState('');
  const [totpCountdown, setTotpCountdown] = useState(0);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!shortcut) return;
    setMode(initialMode);
    setTargetUserId(user?.id || '');
    setShowPassword(false);
    setCopiedField(null);
    if (shortcut.is_principal && !shortcut.has_personal_credential && shortcut.has_shared_credential) {
      setActiveTab('shared');
    } else {
      setActiveTab('personal');
    }
  }, [shortcut, initialMode, user?.id]);

  const effectiveTargetUserId = targetUserId || user?.id || '';

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['shortcut-credentials', shortcut?.id, effectiveTargetUserId],
    queryFn: () =>
      credentialService.getByShortcut(
        shortcut!.id,
        isAdmin && shortcut?.is_principal && effectiveTargetUserId !== user?.id
          ? effectiveTargetUserId
          : undefined
      ),
    enabled: Boolean(shortcut && user),
  });

  const { data: usersData } = useQuery({
    queryKey: ['vault-tenant-users'],
    queryFn: () => userService.getUsers(),
    enabled: Boolean(shortcut?.is_principal && isAdmin),
  });

  const { data: auditData, isLoading: auditLoading, refetch: refetchAudit } = useQuery({
    queryKey: ['shortcut-credentials-audit', shortcut?.id],
    queryFn: () => credentialService.getAuditLogs(shortcut!.id),
    enabled: Boolean(shortcut && isAdmin && activeTab === 'audit'),
  });

  const currentCredential =
    activeTab === 'shared' ? data?.shared ?? null : data?.personal ?? null;

  useEffect(() => {
    if (activeTab === 'audit') return;
    setExtraCode(currentCredential?.extraCode || '');
    setLogin(currentCredential?.login || '');
    setPassword(currentCredential?.password || '');
    setTotpSecret(currentCredential?.totpSecret || '');
    setComments(currentCredential?.comments || '');
    setTotpCountdown(currentCredential?.totpRemainingSeconds || 0);
    setShowPassword(false);
  }, [currentCredential, activeTab, mode]);

  // Atualiza contador 2FA (TOTP) a cada segundo e recarrega o novo código ao expirar
  useEffect(() => {
    if (!currentCredential?.totpCode || activeTab === 'audit') return;
    const timer = setInterval(() => {
      setTotpCountdown((prev) => {
        if (prev <= 1) {
          refetch();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentCredential?.totpCode, activeTab, refetch]);

  if (!shortcut) return null;

  const permissions = data?.permissions;
  const canEditCurrent =
    activeTab === 'shared'
      ? Boolean(permissions?.canEditShared)
      : Boolean(permissions?.canEditPersonal);

  const handleCopy = async (field: 'login' | 'password' | 'extraCode' | 'totp', value: string) => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
    if (field === 'password' || field === 'totp') {
      const copiedSecret = value;
      window.setTimeout(async () => {
        try {
          const current = await navigator.clipboard.readText();
          if (current === copiedSecret) {
            await navigator.clipboard.writeText('');
          }
        } catch {
          // Permissão de leitura do clipboard pode não estar disponível
        }
      }, 30_000);
    }
    toast.success(
      field === 'login'
        ? 'Login copiado!'
        : field === 'extraCode'
          ? 'Código copiado!'
          : field === 'totp'
            ? `Código 2FA (${value}) copiado! (limpeza automática em 30s)`
            : 'Senha copiada! (limpeza automática em 30s)'
    );
    if (field === 'login' || field === 'password') {
      await credentialService.logCopy({
        shortcutId: shortcut.id,
        scope: activeTab === 'shared' ? 'shared' : 'personal',
        field,
        targetUserId: effectiveTargetUserId !== user?.id ? effectiveTargetUserId : undefined,
      });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!extraCode.trim() && !login.trim() && !password && !comments.trim() && !totpSecret.trim()) {
      toast.error('Preencha ao menos o código, login, senha, 2FA ou comentário.');
      return;
    }

    setSaving(true);
    try {
      await credentialService.saveForShortcut(shortcut.id, {
        scope: activeTab === 'shared' ? 'shared' : 'personal',
        targetUserId:
          activeTab === 'personal' && effectiveTargetUserId !== user?.id
            ? effectiveTargetUserId
            : undefined,
        extraCode: extraCode.trim(),
        login: login.trim(),
        password,
        totpSecret: totpSecret.trim(),
        comments: comments.trim(),
      });
      toast.success('Credencial criptografada e salva com sucesso!');
      await Promise.all([
        refetch(),
        queryClient.invalidateQueries({ queryKey: ['desktop-shortcuts'] }),
        isAdmin ? refetchAudit() : Promise.resolve(),
      ]);
      setMode('view');
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Erro ao salvar credencial');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!currentCredential) return;
    if (!window.confirm('Remover esta credencial criptografada do atalho?')) return;

    setDeleting(true);
    try {
      await credentialService.deleteForShortcut(shortcut.id, {
        scope: activeTab === 'shared' ? 'shared' : 'personal',
        targetUserId:
          activeTab === 'personal' && effectiveTargetUserId !== user?.id
            ? effectiveTargetUserId
            : undefined,
      });
      toast.success('Credencial removida.');
      await Promise.all([
        refetch(),
        queryClient.invalidateQueries({ queryKey: ['desktop-shortcuts'] }),
        isAdmin ? refetchAudit() : Promise.resolve(),
      ]);
      setExtraCode('');
      setLogin('');
      setPassword('');
      setComments('');
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Erro ao remover credencial');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-700/70 shadow-2xl shadow-black/80 text-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center shrink-0">
              <KeyRound className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-white truncate">
                Cofre de Senha — {shortcut.nome}
              </h2>
              <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Criptografia AES-256-GCM no banco de dados</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs de Escopo & Governança */}
        <div className="px-5 pt-3 flex items-center gap-1.5 border-b border-white/10 bg-slate-950/30">
          <button
            type="button"
            onClick={() => setActiveTab('personal')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-xl border-b-2 transition-colors cursor-pointer',
              activeTab === 'personal'
                ? 'border-cyan-400 text-cyan-300 bg-cyan-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            )}
          >
            <UserIcon className="w-3.5 h-3.5" />
            <span>Minha Credencial</span>
          </button>

          {shortcut.is_principal && (
            <button
              type="button"
              onClick={() => setActiveTab('shared')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-xl border-b-2 transition-colors cursor-pointer',
                activeTab === 'shared'
                  ? 'border-indigo-400 text-indigo-300 bg-indigo-500/10'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              )}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Empresa (Compartilhada)</span>
            </button>
          )}

          {isAdmin && (
            <button
              type="button"
              onClick={() => setActiveTab('audit')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-xl border-b-2 transition-colors cursor-pointer ml-auto',
                activeTab === 'audit'
                  ? 'border-amber-400 text-amber-300 bg-amber-500/10'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              )}
            >
              <History className="w-3.5 h-3.5" />
              <span>Auditoria</span>
            </button>
          )}
        </div>

        {/* Corpo */}
        <div className="p-5">
          {activeTab === 'audit' ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400">
                  Registro de acessos e alterações neste atalho (Governança).
                </p>
                <button
                  type="button"
                  onClick={() => refetchAudit()}
                  className="text-[11px] text-cyan-400 hover:text-cyan-300 cursor-pointer"
                >
                  Atualizar
                </button>
              </div>
              {auditLoading ? (
                <div className="py-8 flex justify-center text-cyan-400">
                  <Loader2 className="w-5 h-5 animate-spin" />
                </div>
              ) : !auditData?.logs?.length ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  Nenhum evento registrado para este atalho ainda.
                </div>
              ) : (
                <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
                  {auditData.logs.map((log) => (
                    <div
                      key={log.id}
                      className="px-3 py-2 rounded-xl bg-slate-950/70 border border-white/5 text-xs flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <span className="font-semibold text-slate-200">
                          {log.actor_name || log.actor_email || 'Usuário'}
                        </span>{' '}
                        <span className="text-cyan-300">
                          {ACTION_LABELS[log.action] || log.action}
                        </span>{' '}
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-slate-400">
                          {log.scope === 'shared' ? 'Empresa' : 'Individual'}
                        </span>
                        {log.target_name && log.target_name !== log.actor_name && (
                          <span className="text-slate-400 text-[11px] block">
                            Para: {log.target_name}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-500 shrink-0">
                        {new Date(log.created_at).toLocaleString('pt-BR')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : isLoading ? (
            <div className="py-10 flex items-center justify-center gap-2 text-xs text-slate-400">
              <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
              <span>Descriptografando cofre...</span>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4">
              {/* Seletor de Colaborador (Admin em atalho corporativo, aba individual) */}
              {activeTab === 'personal' && permissions?.canManageUsers && usersData?.users && (
                <div className="p-3 rounded-xl bg-slate-950/60 border border-indigo-500/20 space-y-1.5">
                  <label className="text-[11px] font-semibold text-indigo-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Governança Admin — Configurar credencial de:</span>
                  </label>
                  <select
                    value={effectiveTargetUserId}
                    onChange={(e) => setTargetUserId(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    {usersData.users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.id === user?.id ? `${u.name} (Você)` : `${u.name} (${u.email})`}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Banner caso não exista credencial no modo visualização */}
              {mode === 'view' && !currentCredential ? (
                <div className="py-6 px-4 rounded-xl bg-slate-950/60 border border-dashed border-slate-700 text-center space-y-3">
                  <Lock className="w-8 h-8 text-slate-500 mx-auto" />
                  <div>
                    <p className="text-sm font-semibold text-slate-200">
                      Nenhuma senha salva neste cofre
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {canEditCurrent
                        ? 'Clique abaixo para cadastrar login, senha e observações criptografadas.'
                        : 'Apenas administradores podem configurar esta credencial.'}
                    </p>
                  </div>
                  {canEditCurrent && (
                    <button
                      type="button"
                      onClick={() => setMode('edit')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Cadastrar Senha Agora</span>
                    </button>
                  )}
                </div>
              ) : (
                <>
                  {/* Campo Código (Laboratório / Empresa / Filial) */}
                  {(mode === 'edit' || extraCode) && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Código (Laboratório / Empresa / Filial) — Opcional
                      </label>
                      <div className="relative flex items-center">
                        <input
                          type="text"
                          value={extraCode}
                          onChange={(e) => setExtraCode(e.target.value)}
                          readOnly={mode === 'view' || !canEditCurrent}
                          placeholder="ex: 12345 (para DB Diagnósticos, Alvaro Apoio, ERPs...)"
                          autoComplete="off"
                          className={cn(
                            'w-full pl-3 pr-10 py-2 rounded-xl border text-sm text-white placeholder:text-slate-500 focus:outline-none',
                            mode === 'view'
                              ? 'bg-slate-950/70 border-white/10'
                              : 'bg-slate-950 border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                          )}
                        />
                        {extraCode && (
                          <button
                            type="button"
                            onClick={() => handleCopy('extraCode', extraCode)}
                            title="Copiar código"
                            className="absolute right-2 p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-white/10 transition-colors cursor-pointer"
                          >
                            {copiedField === 'extraCode' ? (
                              <Check className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Campo Login */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      Login / Usuário / E-mail
                    </label>
                    <div className="relative flex items-center">
                      <input
                        type="text"
                        value={login}
                        onChange={(e) => setLogin(e.target.value)}
                        readOnly={mode === 'view' || !canEditCurrent}
                        placeholder="ex: usuario@empresa.com.br"
                        autoComplete="off"
                        className={cn(
                          'w-full pl-3 pr-10 py-2 rounded-xl border text-sm text-white placeholder:text-slate-500 focus:outline-none',
                          mode === 'view'
                            ? 'bg-slate-950/70 border-white/10'
                            : 'bg-slate-950 border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                        )}
                      />
                      {login && (
                        <button
                          type="button"
                          onClick={() => handleCopy('login', login)}
                          title="Copiar login"
                          className="absolute right-2 p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          {copiedField === 'login' ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Campo Senha */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-300">Senha</label>
                      {mode === 'edit' && canEditCurrent && (
                        <button
                          type="button"
                          onClick={() => {
                            setPassword(generateStrongPassword(16));
                            setShowPassword(true);
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                        >
                          <Wand2 className="w-3 h-3" />
                          <span>Gerar senha forte</span>
                        </button>
                      )}
                    </div>
                    <div className="relative flex items-center">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        readOnly={mode === 'view' || !canEditCurrent}
                        placeholder="••••••••••••"
                        autoComplete="new-password"
                        className={cn(
                          'w-full pl-3 pr-20 py-2 rounded-xl border text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none',
                          mode === 'view'
                            ? 'bg-slate-950/70 border-white/10'
                            : 'bg-slate-950 border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                        )}
                      />
                      <div className="absolute right-2 flex items-center gap-0.5">
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          title={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                        {password && (
                          <button
                            type="button"
                            onClick={() => handleCopy('password', password)}
                            title="Copiar senha"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-white/10 transition-colors cursor-pointer"
                          >
                            {copiedField === 'password' ? (
                              <Check className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                    {password && (() => {
                      const strength = evaluatePasswordStrength(password);
                      return (
                        <div className="pt-1 space-y-1">
                          <div className="grid grid-cols-4 gap-1">
                            {[1, 2, 3, 4].map((step) => (
                              <div
                                key={step}
                                className={cn(
                                  'h-1 rounded-full transition-colors',
                                  step <= strength.score ? strength.barClass : 'bg-slate-800'
                                )}
                              />
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-[10px]">
                            <span className={cn('font-semibold', strength.textClass)}>
                              Força da senha: {strength.label}
                            </span>
                            {strength.score <= 2 && (
                              <span className="text-slate-500">
                                Use 12+ caracteres, números e símbolos
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Código 2FA (TOTP) ao vivo ou configuração da chave secreta */}
                  {(mode === 'edit' || currentCredential?.totpCode) && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Autenticador 2FA (TOTP)</span>
                        </label>
                        {currentCredential?.totpCode && mode === 'view' && (
                          <span className="text-[10px] font-mono text-emerald-400">
                            Renova em {totpCountdown}s
                          </span>
                        )}
                      </div>

                      {mode === 'view' && currentCredential?.totpCode ? (
                        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30">
                          <span className="font-mono text-lg font-black tracking-[0.3em] text-emerald-200">
                            {currentCredential.totpCode.slice(0, 3)} {currentCredential.totpCode.slice(3)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy('totp', currentCredential.totpCode || '')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 text-xs font-bold cursor-pointer transition-colors"
                          >
                            {copiedField === 'totp' ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>{copiedField === 'totp' ? 'Copiado!' : 'Copiar 2FA'}</span>
                          </button>
                        </div>
                      ) : (
                        <input
                          type="text"
                          value={totpSecret}
                          onChange={(e) => setTotpSecret(e.target.value)}
                          readOnly={!canEditCurrent}
                          placeholder="Chave secreta Base32 ou URI otpauth:// (opcional)"
                          className="w-full px-3 py-2 rounded-xl border text-xs font-mono text-white placeholder:text-slate-500 bg-slate-950 border-slate-700 focus:border-emerald-400 focus:outline-none"
                        />
                      )}
                    </div>
                  )}

                  {/* Campo Comentários (também criptografado no banco) */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      Comentários / Observações (Criptografado)
                    </label>
                    <textarea
                      rows={3}
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      readOnly={mode === 'view' || !canEditCurrent}
                      placeholder={
                        mode === 'view'
                          ? 'Sem comentários registrados.'
                          : 'Ex: PIN de segurança, código da filial, instruções de 2FA...'
                      }
                      className={cn(
                        'w-full px-3 py-2 rounded-xl border text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none resize-none',
                        mode === 'view'
                          ? 'bg-slate-950/70 border-white/10'
                          : 'bg-slate-950 border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                      )}
                    />
                  </div>
                </>
              )}

              {/* Rodapé com Ações */}
              <div className="pt-2 flex items-center justify-between gap-2 border-t border-white/10">
                <div>
                  {currentCredential && canEditCurrent && (
                    <button
                      type="button"
                      onClick={handleDelete}
                      disabled={deleting}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {deleting ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                      <span>Remover</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {mode === 'view' ? (
                    <>
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        Fechar
                      </button>
                      {canEditCurrent && currentCredential && (
                        <button
                          type="button"
                          onClick={() => setMode('edit')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                        >
                          <KeyRound className="w-3.5 h-3.5" />
                          <span>Editar Senha</span>
                        </button>
                      )}
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => (currentCredential ? setMode('view') : onClose())}
                        className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        Cancelar
                      </button>
                      {canEditCurrent && (
                        <button
                          type="submit"
                          disabled={saving}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {saving ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <ShieldCheck className="w-3.5 h-3.5" />
                          )}
                          <span>Salvar Criptografado</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
