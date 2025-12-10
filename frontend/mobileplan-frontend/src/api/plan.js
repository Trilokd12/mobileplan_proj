// src/api/plan.js
import axios from 'axios';
import { BASE_API_URL } from './config';

// 1. Fetching all plans (maps to GET /api/v1/plans)
export const fetchAllPlans = async () => {
    const response = await axios.get(`${BASE_API_URL}/v1/plans`);
    return response.data; // Return the list of PlanResponse DTOs
};

// 2. Fetching filtered plans (maps to GET /api/v1/plans/search)
// NOTE: Your Spring Controller uses @ModelAttribute, so we send parameters as query params
export const fetchFilteredPlans = async (filterRequest) => {
    // Axios handles serializing the filterRequest object into ?param1=value1&param2=value2
    const response = await axios.get(`${BASE_API_URL}/v1/plans/search`, { 
        params: filterRequest 
    });
    return response.data;
};

// 3. Fetching single plan details (maps to GET /api/v1/plans/{id})
export const fetchPlanDetails = async (planId) => {
    const response = await axios.get(`${BASE_API_URL}/v1/plans/${planId}`);
    return response.data;
};

// Maps to POST /api/v1/customize
export const calculateCustomPrice = async (customRequest, signal) => {
    const response = await axios.post(`${BASE_API_URL}/v1/customize`, customRequest, { signal });
    return response.data; // Should return a CustomPlanResult
};