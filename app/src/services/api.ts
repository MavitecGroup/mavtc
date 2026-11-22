import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

// Adicionar Tenant ID selecionado no header se configurado
api.interceptors.request.use((config) => {
  const activeTenantId = localStorage.getItem('openhub_active_tenant_id');
  if (activeTenantId) {
    config.headers['X-Tenant-Id'] = activeTenantId;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
