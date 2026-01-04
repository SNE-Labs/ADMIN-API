// API integration for SNE Labs API Console
import { api } from '../lib/api-client';
import { API_ENDPOINTS } from '../lib/api-endpoints';

// API Data Fetching Functions (Real API calls only)
export const fetchServicesData = async () => {
  try {
    const response = await api.get(API_ENDPOINTS.v1.SYSTEM_STATUS);
    return response.data.services || [];
  } catch (error) {
    console.error('Failed to fetch services data:', error);
    throw error;
  }
};

export const fetchKPIData = async () => {
  try {
    const response = await api.get(API_ENDPOINTS.v1.GLOBAL_METRICS);
    return response.data.kpis || {
      requestsPerMin: 0,
      errorRate: 0,
      p50Latency: 0,
      p95Latency: 0,
      cacheHit: 0,
    };
  } catch (error) {
    console.error('Failed to fetch KPIs data:', error);
    throw error;
  }
};

export const fetchUsersData = async () => {
  try {
    const response = await api.get('/api/admin/users');
    return response.data.users || [];
  } catch (error) {
    console.error('Failed to fetch users data:', error);
    throw error;
  }
};

export const fetchRequestsData = async () => {
  try {
    const response = await api.get('/api/admin/requests');
    return response.data.requests || [];
  } catch (error) {
    console.error('Failed to fetch requests data:', error);
    throw error;
  }
};

export const fetchErrorsData = async () => {
  try {
    const response = await api.get('/api/admin/errors');
    return response.data.errors || [];
  } catch (error) {
    console.error('Failed to fetch errors data:', error);
    throw error;
  }
};

export const fetchLogsData = async () => {
  try {
    const response = await api.get('/api/admin/logs');
    return response.data.logs || [];
  } catch (error) {
    console.error('Failed to fetch logs data:', error);
    throw error;
  }
};

export const fetchIncidentsData = async () => {
  try {
    const response = await api.get('/api/admin/incidents');
    return response.data.incidents || [];
  } catch (error) {
    console.error('Failed to fetch incidents data:', error);
    throw error;
  }
};

export const fetchAuditLogData = async () => {
  try {
    const response = await api.get('/api/admin/audit');
    return response.data.audit || [];
  } catch (error) {
    console.error('Failed to fetch audit log data:', error);
    throw error;
  }
};

export const fetchConfigData = async () => {
  try {
    const response = await api.get('/api/admin/config');
    return response.data || {
      rateLimits: [],
      cacheTTL: [],
      featureFlags: [],
    };
  } catch (error) {
    console.error('Failed to fetch config data:', error);
    throw error;
  }
};

export const fetchTimeSeriesData = async () => {
  try {
    const response = await api.get('/api/admin/metrics/timeseries');
    return response.data || [];
  } catch (error) {
    console.error('Failed to fetch time series data:', error);
    // Return empty array instead of throwing to avoid breaking the UI
    return [];
  }
};

// Health check function
export const checkApiHealth = async () => {
  try {
    const response = await api.get(API_ENDPOINTS.health);
    return response.data;
  } catch (error) {
    console.error('API health check failed:', error);
    return { status: 'error', message: 'API unavailable' };
  }
};
