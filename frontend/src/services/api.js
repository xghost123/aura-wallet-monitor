import axios from 'axios';
import { authService } from './auth';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = authService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 responses
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      authService.logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

const api = {
  // Auth endpoints
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getCurrentUser: () => apiClient.get('/auth/me'),

  // Wallet endpoints (user)
  getWallets: () => apiClient.get('/wallets'),
  getWallet: (id) => apiClient.get(`/wallets/${id}`),
  addWallet: (data) => apiClient.post('/wallets', data),
  deleteWallet: (id) => apiClient.delete(`/wallets/${id}`),

  // Admin endpoints
  admin: {
    getAllUsers: () => apiClient.get('/admin/users'),
    getUserDetails: (userId) => apiClient.get(`/admin/users/${userId}`),
    deleteUser: (userId) => apiClient.delete(`/admin/users/${userId}`),
    toggleUserStatus: (userId) => apiClient.patch(`/admin/users/${userId}/toggle-status`),
    getAllWallets: () => apiClient.get('/admin/wallets'),
    deleteWallet: (walletId) => apiClient.delete(`/admin/wallets/${walletId}`)
  }
};

export default api;

