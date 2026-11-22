import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

// Adicionar Tenant ID selecionado no header se configurado
api.interceptors.request.use((config) => {
  const activeTenantId = localStorage.getItem('mavtc_active_tenant_id');
  if (activeTenantId) {
    config.headers['X-Tenant-Id'] = activeTenantId;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthCheck = error.config?.url?.includes('/auth/me');
    const isPublicRoute = ['/', '/login', '/register'].includes(window.location.pathname);
    if (error.response?.status === 401 && !isAuthCheck && !isPublicRoute) {
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
