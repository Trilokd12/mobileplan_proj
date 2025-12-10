// src/state/authStore.js
import { create } from 'zustand';
import axios from 'axios';
import { BASE_API_URL } from '../api/config';

// 1. Define the store
export const useAuthStore = create((set, get) => ({
  // State
  token: localStorage.getItem('jwtToken') || null,
  user: JSON.parse(localStorage.getItem('user')) || null,
  isAuthenticated: !!localStorage.getItem('jwtToken'),

  // Actions
  login: (token, userDetails) => {
    // 2. Save token and user details on successful login
    localStorage.setItem('jwtToken', token);
    localStorage.setItem('user', JSON.stringify(userDetails));
    set({ token, user: userDetails, isAuthenticated: true });
  },

  logout: () => {
    // 3. Clear storage and state on logout
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('user');
    set({ token: null, user: null, isAuthenticated: false });
  },

  // Note: We don't handle the API call here; we handle the *result* of the API call.
}));

// Set the global Authorization header on load and on state change
useAuthStore.subscribe((state) => {
    if (state.token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${state.token}`;
    } else {
        delete axios.defaults.headers.common['Authorization'];
    }
});

// Initial setup to check token and set header when app loads
const initialToken = localStorage.getItem('jwtToken');
if (initialToken) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${initialToken}`;
}