// src/utils/api.js
import axios from 'axios';

// -------------------------------
// Base API Configuration
// -------------------------------
const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// -------------------------------
// Attach Auth Token Automatically
// -------------------------------
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// -------------------------------
// AUTH API
// -------------------------------
export const authAPI = {
  // User Login
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('userRole', response.data.role || 'user');
    }
    return response;
  },

  // User Registration
  register: (userData) => api.post('/auth/register', userData),

  // Get Current Auth State
  getCurrentUser: () => ({
    isAuthenticated: !!localStorage.getItem('token'),
    role: localStorage.getItem('userRole') || 'user',
  }),

  // Logout User
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
  },
};

// -------------------------------
// QUIZ API
// -------------------------------
export const quizAPI = {
  // Get all available quizzes
  getAllQuizzes: async () => {
    try {
      const response = await api.get('/quizzes');
      return response.data || [];
    } catch (error) {
      console.error('❌ Error fetching quizzes:', error);
      return [];
    }
  },

  // Get single quiz by ID
  getQuizById: async (id) => {
    try {
      console.log(`📘 Fetching quiz with ID: ${id}`);
      const response = await api.get(`/quizzes/${id}`);
      console.log('✅ Quiz data received:', response.data);
      return response.data;
    } catch (error) {
      console.error(`❌ Error fetching quiz ${id}:`, error);
      if (error.response?.status === 404) {
        throw new Error('Quiz not found');
      }
      throw error;
    }
  },

  // Submit quiz answers
  submitQuiz: (quizId, answers) =>
    api.post(`/quizzes/${quizId}/submit`, answers),

  // Get logged-in user's quiz results
  getUserResults: () => api.get('/quizzes/results'),
};

// -------------------------------
// ADMIN API
// -------------------------------
export const adminAPI = {
  getAllUsers: () => api.get('/admin/users'),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  // Add more admin-specific endpoints as needed
};

// -------------------------------
// Export API Instance (Optional)
// -------------------------------
export default api;
