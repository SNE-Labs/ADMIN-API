import axios from 'axios';
import { API_BASE_URL, buildApiUrl } from './api-endpoints';

// Create axios instance with default config
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token if available
apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage or session
    const token = localStorage.getItem('sne_token') || sessionStorage.getItem('sne_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add request ID for tracking
    config.headers['X-Request-ID'] = `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('sne_token');
      sessionStorage.removeItem('sne_token');
      // Redirect to login or show auth error
      console.warn('Authentication required');
    }

    if (error.response?.status === 429) {
      console.warn('Rate limit exceeded');
    }

    return Promise.reject(error);
  }
);

// Helper functions for common HTTP methods
export const api = {
  get: <T = any>(url: string, config?: any) => apiClient.get<T>(url, config),
  post: <T = any>(url: string, data?: any, config?: any) => apiClient.post<T>(url, data, config),
  put: <T = any>(url: string, data?: any, config?: any) => apiClient.put<T>(url, data, config),
  delete: <T = any>(url: string, config?: any) => apiClient.delete<T>(url, config),
};

// Health check function
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
};

// Type definitions for API responses
export interface ApiResponse<T = any> {
  data: T;
  status: number;
  message?: string;
}

export interface User {
  id: string;
  wallet: string;
  tier: 'Free' | 'Pro' | 'Enterprise';
  expiry: string;
  status: 'active' | 'suspended' | 'expired';
  last_seen: string;
  usage_24h: number;
}

export interface Service {
  id: string;
  name: string;
  status: 'healthy' | 'degraded' | 'down';
  uptime: string;
  version: string;
  requests: number;
  errors: number;
}

export interface KPIData {
  requestsPerMin: number;
  errorRate: number;
  p50Latency: number;
  p95Latency: number;
  cacheHit: number;
}
