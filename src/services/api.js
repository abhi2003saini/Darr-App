import axios from 'axios';

// Base API configuration
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // Using JSONPlaceholder as dummy API
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth APIs
export const authAPI = {
  login: (phoneNumber, countryCode) => api.post('/users', { phoneNumber, countryCode }),
  verifyOTP: (phoneNumber, otp) => api.post('/users/verify', { phoneNumber, otp }),
  signup: (userData) => api.post('/users', userData),
};

// Property APIs
export const propertyAPI = {
  getAllProperties: () => api.get('/posts'), // Using posts as dummy properties
  getPropertyDetails: (id) => api.get(`/posts/${id}`),
  getTopCities: () => api.get('/posts?_limit=5'), // Getting first 5 posts as top cities
  searchProperties: (query) => api.get(`/posts?q=${query}`),
};

// User Profile APIs
export const profileAPI = {
  getUserProfile: () => api.get('/users/1'),
  updateProfile: (data) => api.put('/users/1', data),
  getTrips: () => api.get('/posts?userId=1'), // Get user's trips
  getSavedProperties: () => api.get('/posts?_limit=10'), // Get saved properties
};

// Review APIs
export const reviewAPI = {
  getReviews: (propertyId) => api.get(`/comments?postId=${propertyId}`),
  addReview: (data) => api.post('/comments', data),
};

// Add request interceptor for auth token
api.interceptors.request.use(
  async (config) => {
    try {
      // You can add auth token logic here
      return config;
    } catch (error) {
      return Promise.reject(error);
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Handle different error cases
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.data);
      throw new Error(error.response.data.message || 'Server error occurred');
    } else if (error.request) {
      // Request was made but no response
      console.error('Network Error:', error.request);
      throw new Error('Network error occurred');
    } else {
      // Other errors
      console.error('Error:', error.message);
      throw new Error('An error occurred');
    }
  }
);

export default api;