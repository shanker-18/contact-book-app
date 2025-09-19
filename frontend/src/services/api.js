import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // Handle common error scenarios
    const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
    
    // You can add global error handling here
    console.error('API Error:', errorMessage);
    
    return Promise.reject({
      message: errorMessage,
      status: error.response?.status,
      errors: error.response?.data?.errors,
    });
  }
);

// Contact API methods
export const contactAPI = {
  // Get contacts with pagination
  getContacts: async (page = 1, limit = 10) => {
    try {
      const response = await api.get(`/contacts?page=${page}&limit=${limit}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Add new contact
  addContact: async (contactData) => {
    try {
      const response = await api.post('/contacts', contactData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Delete contact
  deleteContact: async (contactId) => {
    try {
      const response = await api.delete(`/contacts/${contactId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get single contact (for future use)
  getContact: async (contactId) => {
    try {
      const response = await api.get(`/contacts/${contactId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await api.get('/health');
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default api;
