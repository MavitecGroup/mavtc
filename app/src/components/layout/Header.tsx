import { useNavigate, useLocation } from 'react-router-dom';
import {
  Grid,
  Users,
  Shield,
  Building2,
  LogOut,
  LogIn,
  UserPlus,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../store/AuthContext';
import { useTenant } from '../../store/TenantContext';
import { cn } from '../../lib/utils';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAdmin, isSuperAdmin } = useAuth();
  const { tenants, activeTenant, setActiveTenant } = useTenant();

  const navItems = [
    { label: 'Menu Apps', path: '/', icon: Grid },
    ...(isAdmin ? [{ label: 'Usuários', path: '/users', icon: Users }] : []),
    ...(isAdmin ? [{ label: 'Perfis & Acesso', path: '/profiles', icon: Shield }] : []),
    ...(isSuperAdmin ? [{ label: 'Empresas (B2B)', path: '/tenants', icon: Building2 }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-cyan-400/40 bg-gradient-to-r from-[#071530]/95 via-[#0b234d]/95 to-[#081a3a]/95 backdrop-blur-md shadow-[0_4px_24px_-4px_rgba(34,211,238,0.35)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Lado Esquerdo: Marca & Seletor de Tenant */}
        <div className="flex items-center gap-6">
          <div
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <img
              src="/assets/mavtc-icon.png"
              alt="MAVTC"
              className="h-9 w-9 object-contain group-hover:scale-105 transition-transform"
            />
            <img
              src="/assets/mavtc-wordmark.png"
              alt="MAVTC Workspace Hub"
              className="h-8 object-contain"
            />
          </div>

          {/* Seletor de Empresa (Multi-tenant B2B2B) */}
          {tenants.length > 1 && isSuperAdmin && (
            <div className="relative flex items-center">
              <Building2 className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <select
                value={activeTenant?.id || ''}
                onChange={(e) => {
                  const t = tenants.find((item) => item.id === e.target.value);
                  if (t) setActiveTenant(t);
                }}
                className="pl-8 pr-7 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 appearance-none cursor-pointer"
              >
                {tenants.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 pointer-events-none" />
            </div>
          )}

          {activeTenant && !isSuperAdmin && (
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
              <Building2 className="w-3.5 h-3.5 text-sky-500" />
              <span className="font-medium text-slate-700 dark:text-slate-300">{activeTenant.name}</span>
            </div>
          )}
        </div>

        {/* Navegação Central */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  'flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer',
                  active
                    ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200/80 dark:border-sky-800'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Lado Direito: Usuário + Logout */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[140px]">
                  {user.name}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate max-w-[140px]">
                  {user.role === 'SUPER_ADMIN' ? 'Super Admin' : user.position || 'Colaborador'}
                </div>
              </div>

              <button
                onClick={logout}
                title="Sair do MAVTC"
                className="p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
              <button
                onClick={() => navigate('/login')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Entrar</span>
              </button>
              <button
                onClick={() => navigate('/register')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-xs transition-colors cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Criar Conta</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
