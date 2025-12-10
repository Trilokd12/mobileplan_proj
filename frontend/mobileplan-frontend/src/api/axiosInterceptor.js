// src/api/axiosInterceptor.js (New file)
import axios from 'axios';
import { useAuthStore } from '../state/authStore'; // Import the store

// Create a configured instance of axios
const api = axios.create({
    baseURL: 'http://localhost:8080/api/v1', // Use a base URL for cleaner calls
});

// Response Interceptor
api.interceptors.response.use(
    (response) => response, // Pass successful responses straight through
    (error) => {
        // CRITICAL: Handle 401 Unauthorized centrally
        if (error.response && error.response.status === 401) {
            console.warn("Unauthorized request (401). Logging user out.");
            // Log out the user via the Zustand store
            useAuthStore.getState().logout(); 
            // Redirect logic (e.g., window.location.href = '/login';)
        }
        return Promise.reject(error);
    }
);

export default api;