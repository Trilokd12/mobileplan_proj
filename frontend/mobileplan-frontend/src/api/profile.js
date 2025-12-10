// src/api/profile.js
import axios from 'axios';
import { BASE_API_URL } from './config';

// Maps to GET /api/v1/profile
export const fetchProfile = async () => {
    // Requires JWT (set via authStore)
    const response = await axios.get(`${BASE_API_URL}/v1/profile`); 
    return response.data; // Returns ProfileResponse DTO
};

// Maps to PUT /api/v1/profile/update
export const updateProfile = async (profileUpdateRequest) => {
    // Requires JWT
    const response = await axios.put(`${BASE_API_URL}/v1/profile/update`, profileUpdateRequest);
    return response.data; // Returns updated ProfileResponse DTO
};