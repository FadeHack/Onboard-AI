// src/lib/api.ts
import axios, { AxiosError } from 'axios';
import { useAuthStore } from '@/store/authStore';
import { logRequest, logResponse, logError } from './logger';

const baseURL = import.meta.env.VITE_API_BASE_URL;

if (!baseURL) {
  console.error("VITE_API_BASE_URL is not defined. Please check your .env.local file.");
}

const api = axios.create({
  baseURL: baseURL,
});

// --- Request Interceptor ---
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    logRequest(config); // Log the outgoing request
    return config;
  },
  (error) => {
    logError(error); // Log request setup errors
    return Promise.reject(error);
  }
);

// --- Response Interceptor ---
api.interceptors.response.use(
  (response) => {
    logResponse(response); // Log the successful response
    return response;
  },
  (error: AxiosError) => {
    logError(error); // Log the error response

    // Handle 401 Unauthorized Errors
    if (error.response?.status === 401) {
      const { clearAuth } = useAuthStore.getState();
      // Check if it's not a login failure to avoid logout loops
      if (!error.config?.url?.includes('/landing')) {
        console.log('%c[Auth] Token expired or invalid. Logging out.', 'color: orange; font-weight: bold;');
        clearAuth();
        // Reload the page to reset the app state and trigger redirect
        window.location.reload();
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;