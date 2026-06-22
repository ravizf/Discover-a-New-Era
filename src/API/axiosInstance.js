import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com';

const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 seconds timeout
});

// Request interceptor (can be used for logging or adding headers if needed)
axiosInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling API errors globally (e.g. status codes)
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Custom error logging or hook
    console.error('API Error Response:', error);
    return Promise.reject(error);
  }
);

export default axiosInstance;
