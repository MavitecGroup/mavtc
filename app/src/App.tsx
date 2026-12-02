import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './store/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { Login } from './pages/Login';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { DesktopWorkspace } from './pages/DesktopWorkspace';
import { Users } from './pages/Users';
import { Profiles } from './pages/Profiles';
import { Tenants } from './pages/Tenants';
import { Loader2 } from 'lucide-react';

function ProtectedRoute({ children, adminOnly = false }: { children: React.ReactNode; adminOnly?: boolean }) {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-sky-500">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function OpenWorkspaceRoute({ children }: { children: React.ReactNode }) {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-sky-500">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Login initialMode="register" />} />
      <Route path="/privacidade" element={<PrivacyPolicy />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />

      <Route
        path="/"
        element={
          <OpenWorkspaceRoute>
            <DesktopWorkspace />
          </OpenWorkspaceRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <OpenWorkspaceRoute>
            <AppLayout />
          </OpenWorkspaceRoute>
        }
      >
        <Route
          path="users"
          element={
            <ProtectedRoute adminOnly>
              <Users />
            </ProtectedRoute>
          }
        />
        <Route
          path="profiles"
          element={
            <ProtectedRoute adminOnly>
              <Profiles />
            </ProtectedRoute>
          }
        />
        <Route
          path="tenants"
          element={
            <ProtectedRoute adminOnly>
              <Tenants />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route
        path="/users"
        element={
          <OpenWorkspaceRoute>
            <AppLayout />
          </OpenWorkspaceRoute>
        }
      >
        <Route
          index
          element={
            <ProtectedRoute adminOnly>
              <Users />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route
        path="/profiles"
        element={
          <OpenWorkspaceRoute>
            <AppLayout />
          </OpenWorkspaceRoute>
        }
      >
        <Route
          index
          element={
            <ProtectedRoute adminOnly>
              <Profiles />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route
        path="/tenants"
        element={
          <OpenWorkspaceRoute>
            <AppLayout />
          </OpenWorkspaceRoute>
        }
      >
        <Route
          index
          element={
            <ProtectedRoute adminOnly>
              <Tenants />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
