// src/api/user.js
import axios from 'axios';
import { BASE_API_URL } from './config';

// Maps to GET /api/v1/user/status
export const fetchUserStatus = async () => {
    // Axios sends the JWT token automatically
    const response = await axios.get(`${BASE_API_URL}/v1/user/status`);
    return response.data; // Expected: UserStatusResponse DTO
};