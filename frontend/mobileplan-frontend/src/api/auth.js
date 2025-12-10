// src/api/auth.js
import axios from 'axios';
import { BASE_API_URL } from './config';

// Maps to POST /api/auth/signup
export const register = (data) => {
  return axios.post(`${BASE_API_URL}/auth/signup`, data);
};

// Maps to POST /api/auth/signin
export const login = (data) => {
  // Expected response structure from your JwtResponse: { token: "...", id: ..., username: ... }
  return axios.post(`${BASE_API_URL}/auth/signin`, data);
};