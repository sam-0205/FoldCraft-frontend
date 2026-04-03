import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = Cookies.get('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-refresh on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refreshToken = Cookies.get('refresh_token');
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${API_URL}/auth/refresh`, { refreshToken });
          Cookies.set('access_token', data.accessToken, { expires: 1 });
          Cookies.set('refresh_token', data.refreshToken, { expires: 7 });
          original.headers.Authorization = `Bearer ${data.accessToken}`;
          return api(original);
        } catch {
          Cookies.remove('access_token');
          Cookies.remove('refresh_token');
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data: { username: string; email: string; password: string; displayName?: string }) =>
    api.post('/auth/register', data),
  login: (data: { usernameOrEmail: string; password: string }) =>
    api.post('/auth/login', data),
  refresh: (refreshToken: string) =>
    api.post('/auth/refresh', { refreshToken }),
};

// ─── Origamis ─────────────────────────────────────────────────────────────────
export const origamiApi = {
  getAll: (params?: {
    page?: number;
    size?: number;
    sort?: string;
    category?: string;
    difficulty?: string;
  }) => api.get('/origamis', { params }),

  getById: (id: number) => api.get(`/origamis/${id}`),

  getFeatured: () => api.get('/origamis/featured'),

  search: (q: string, page = 0, size = 12) =>
    api.get('/origamis/search', { params: { q, page, size } }),

  getCategories: () => api.get('/origamis/categories'),

  create: (data: unknown) => api.post('/origamis', data),

  update: (id: number, data: unknown) => api.put(`/origamis/${id}`, data),

  delete: (id: number) => api.delete(`/origamis/${id}`),

  toggleFavorite: (id: number) => api.post(`/origamis/${id}/favorite`),

  toggleCompleted: (id: number) => api.post(`/origamis/${id}/complete`),
};

// ─── Users ────────────────────────────────────────────────────────────────────
export const userApi = {
  getMe: () => api.get('/users/me'),
  updateProfile: (data: { displayName?: string; avatarUrl?: string }) =>
    api.put('/users/me', data),
  getFavorites: () => api.get('/users/me/favorites'),
  getCompleted: () => api.get('/users/me/completed'),
};
