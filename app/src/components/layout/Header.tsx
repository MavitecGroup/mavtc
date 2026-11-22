import { useNavigate, useLocation } from 'react-router-dom';
import {
  Grid,
  Users,
  Shield,
  Building2,
  Sun,
  Moon,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../store/AuthContext';
import { useTheme } from '../../store/ThemeContext';
import { useTenant } from '../../store/TenantContext';
import { cn } from '../../lib/utils';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAdmin, isSuperAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { tenants, activeTenant, setActiveTenant } = useTenant();

  const navItems = [
    { label: 'Menu Apps', path: '/', icon: Grid },
    ...(isAdmin ? [{ label: 'Usuários', path: '/users', icon: Users }] : []),
    ...(isAdmin ? [{ label: 'Perfis & Acesso', path: '/profiles', icon: Shield }] : []),
    ...(isSuperAdmin ? [{ label: 'Empresas (B2B)', path: '/tenants', icon: Building2 }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Lado Esquerdo: Marca & Seletor de Tenant */}
        <div className="flex items-center gap-6">
          <div
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <Grid className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                OpenHub
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 border border-sky-200 dark:border-sky-800">
                  B2B
                </span>
              </span>
            </div>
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

        {/* Lado Direito: Tema + Usuário + Logout */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[140px]">
                {user?.name}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate max-w-[140px]">
                {user?.role === 'SUPER_ADMIN' ? 'Super Admin' : user?.position || 'Colaborador'}
              </div>
            </div>

            <button
              onClick={logout}
              title="Sair do OpenHub"
              className="p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
