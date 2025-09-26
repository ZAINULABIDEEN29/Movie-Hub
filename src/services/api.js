import axios from 'axios';
import { API_CONFIG } from '../constants/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: 10000,
  params: {
    api_key: API_CONFIG.API_KEY,
    language: 'en-US'
  }
});

// Request interceptor for adding auth tokens, logging, etc.
apiClient.interceptors.request.use(
  (config) => {
    // Add timestamp to prevent caching issues
    config.params = {
      ...config.params,
      _t: Date.now()
    };
    
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for handling common responses and errors
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ Response Error:', error);
    
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          console.error('🔐 Unauthorized access');
          break;
        case 403:
          console.error('🚫 Forbidden access');
          break;
        case 404:
          console.error('🔍 Resource not found');
          break;
        case 429:
          console.error('⏱️ Rate limit exceeded');
          break;
        case 500:
          console.error('🔥 Internal server error');
          break;
        default:
          console.error(`❌ HTTP Error ${status}:`, data);
      }
    } else if (error.request) {
      // Network error
      console.error('🌐 Network Error:', error.message);
    } else {
      // Other error
      console.error('💥 Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
