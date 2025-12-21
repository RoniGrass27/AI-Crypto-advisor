import axios from 'axios';
import { API_ENDPOINTS } from '../utils/constants';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Redirect to login will be handled by AuthContext
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API methods
export const authAPI = {
  signup: async (email, name, password) => {
    const response = await api.post(API_ENDPOINTS.AUTH.SIGNUP, {
      email,
      name,
      password,
    });
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, {
      email,
      password,
    });
    return response.data;
  },
};

// Onboarding API methods
export const onboardingAPI = {
  getPreferences: async () => {
    const response = await api.get(API_ENDPOINTS.ONBOARDING.GET);
    return response.data;
  },

  savePreferences: async (cryptoAssets, investorType, contentTypes) => {
    const response = await api.post(API_ENDPOINTS.ONBOARDING.POST, {
      cryptoAssets,
      investorType,
      contentTypes,
    });
    return response.data;
  },
};

// Dashboard API methods
export const dashboardAPI = {
  getDashboard: async () => {
    const response = await api.get(API_ENDPOINTS.DASHBOARD.GET);
    return response.data;
  },
};

// Feedback API methods
export const feedbackAPI = {
  submitFeedback: async (contentType, contentId, vote) => {
    const response = await api.post(API_ENDPOINTS.FEEDBACK.POST, {
      contentType,
      contentId,
      vote,
    });
    return response.data;
  },

  getFeedback: async (contentType, limit = 50) => {
    const response = await api.get(API_ENDPOINTS.FEEDBACK.GET, {
      params: { contentType, limit },
    });
    return response.data;
  },
};

export default api;

