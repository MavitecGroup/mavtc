import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  Shield,
  Plus,
  Pencil,
  Trash2,
  Lock,
  Check,
  X,
  Loader2,
  Sliders,
} from 'lucide-react';
import { profileService } from '../services/profileService';
import { useAuth } from '../store/AuthContext';
import { useTenant } from '../store/TenantContext';
import type { Profile } from '../types';

export function Profiles() {
  const queryClient = useQueryClient();
  const { isSuperAdmin } = useAuth();
  const { activeTenant } = useTenant();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);

  // Form State
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [cor, setCor] = useState('#0284c7');
  const [icone, setIcone] = useState('shield');
  const [permissions, setPermissions] = useState<Record<string, boolean>>({
    manage_apps: false,
    manage_users: false,
    view_apps: true,
  });

  const { data: profilesData, isLoading } = useQuery({
    queryKey: ['profiles', activeTenant?.id],
    queryFn: () => profileService.getProfiles(),
  });

  const profiles = profilesData?.profiles || [];

  const createMutation = useMutation({
    mutationFn: (payload: any) => profileService.createProfile(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      toast.success('Perfil de acesso criado com sucesso!');
      setModalOpen(false);
      resetForm();
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || 'Erro ao criar perfil');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: any }) =>
      profileService.updateProfile(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      toast.success('Perfil atualizado com sucesso!');
      setModalOpen(false);
      resetForm();
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || 'Erro ao atualizar perfil');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => profileService.deleteProfile(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      toast.success('Perfil removido com sucesso!');
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.error || 'Erro ao remover perfil');
    },
  });

  const resetForm = () => {
    setEditingProfile(null);
    setNome('');
    setDescricao('');
    setCor('#0284c7');
    setIcone('shield');
    setPermissions({
      manage_apps: false,
      manage_users: false,
      view_apps: true,
    });
  };

  const handleOpenEdit = (p: Profile) => {
    setEditingProfile(p);
    setNome(p.nome);
    setDescricao(p.descricao || '');
    setCor(p.cor || '#0284c7');
    setIcone(p.icone || 'shield');
    setPermissions(p.permissions || {});
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProfile) {
      updateMutation.mutate({
        id: editingProfile.id,
        payload: { nome, descricao, cor, icone, permissions },
      });
    } else {
      createMutation.mutate({ nome, descricao, cor, icone, permissions });
    }
  };

  return (
    <div className="space-y-6">
      {/* Topo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-6 h-6 text-sky-500" />
            Perfis de Acesso & Permissões (RBAC)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Defina quais ações cada grupo de colaboradores pode realizar no portal
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-sm shadow-sky-600/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Perfil Personalizado</span>
        </button>
      </div>

      {/* Grid de Perfis */}
      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center text-slate-400 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
          <span className="text-xs">Carregando perfis de acesso...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {profiles.map((p) => (
            <div
              key={p.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:border-sky-500/50 transition-all flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    style={{ backgroundColor: `${p.cor}20`, color: p.cor }}
                    className="w-10 h-10 rounded-2xl flex items-center justify-center"
                  >
                    <Shield className="w-5 h-5" />
                  </div>

                  {p.is_default ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      <Lock className="w-3 h-3" />
                      Nativo
                    </span>
                  ) : (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="p-1 rounded-lg text-slate-400 hover:text-sky-600 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Excluir o perfil ${p.nome}?`)) {
                            deleteMutation.mutate(p.id);
                          }
                        }}
                        className="p-1 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{p.nome}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {p.descricao || 'Sem descrição cadastrada'}
                </p>
              </div>

              {/* Badges de Permissões */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Capacidades:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {p.permissions?.all ? (
                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-[10px] font-semibold">
                      Acesso Irrestrito Total
                    </span>
                  ) : (
                    <>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-semibold">
                        Ver Atalhos
                      </span>
                      {p.permissions?.manage_apps && (
                        <span className="px-2 py-0.5 rounded-md bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 text-[10px] font-semibold">
                          Gerenciar Atalhos
                        </span>
                      )}
                      {p.permissions?.manage_users && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 text-[10px] font-semibold">
                          Gerenciar Usuários
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Criar / Editar Perfil */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {editingProfile ? 'Editar Perfil' : 'Novo Perfil de Acesso'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nome do Perfil
                </label>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                  placeholder="Ex: TI Nível 2, Suporte Operacional..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Descrição
                </label>
                <textarea
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  rows={2}
                  placeholder="Finalidade deste perfil de acesso..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {/* Permissões */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Permissões de Acesso
                </label>

                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={permissions.manage_apps ?? false}
                    onChange={(e) =>
                      setPermissions((prev) => ({ ...prev, manage_apps: e.target.checked }))
                    }
                    className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500"
                  />
                  <span>Pode adicionar/editar atalhos oficiais da empresa</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={permissions.manage_users ?? false}
                    onChange={(e) =>
                      setPermissions((prev) => ({ ...prev, manage_users: e.target.checked }))
                    }
                    className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500"
                  />
                  <span>Pode gerenciar colaboradores e redefinir senhas</span>
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-slate-100 dark:border-slate-800">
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
                  {editingProfile ? 'Salvar Perfil' : 'Criar Perfil'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
