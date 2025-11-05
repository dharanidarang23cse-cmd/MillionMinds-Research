import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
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

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  register: (userData) => api.post('/users/register', userData),
  login: (credentials) => api.post('/users/login', credentials),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (userData) => api.put('/users/profile', userData),
};

// Papers API calls
export const papersAPI = {
  getAll: (params = {}) => api.get('/papers', { params }),
  getById: (id) => api.get(`/papers/${id}`),
  create: (paperData) => api.post('/papers', paperData),
  update: (id, paperData) => api.put(`/papers/${id}`, paperData),
  delete: (id) => api.delete(`/papers/${id}`),
  getCategories: () => api.get('/papers/categories'),
  incrementDownload: (id) => api.post(`/papers/${id}/download`),
};

// Bookings API calls
export const bookingsAPI = {
  create: (bookingData) => api.post('/bookings', bookingData),
  getMyBookings: (params = {}) => api.get('/bookings/my-bookings', { params }),
  getAll: (params = {}) => api.get('/bookings', { params }),
  getById: (id) => api.get(`/bookings/${id}`),
  update: (id, bookingData) => api.put(`/bookings/${id}`, bookingData),
  updateStatus: (id, statusData) => api.put(`/bookings/${id}/status`, statusData),
  delete: (id) => api.delete(`/bookings/${id}`),
  getServiceTypes: () => api.get('/bookings/service-types'),
};

// Admin API calls
export const adminAPI = {
  getUsers: (params = {}) => api.get('/users', { params }),
};

export default api;