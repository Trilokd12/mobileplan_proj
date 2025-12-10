// src/api/order.js
import axios from 'axios';
import { BASE_API_URL } from './config';

// Maps to POST /api/v1/checkout
// Accepts the CheckoutRequest DTO
export const placeCheckoutOrder = async (checkoutRequest) => {
    const response = await axios.post(`${BASE_API_URL}/v1/checkout`, checkoutRequest);
    return response.data; // Returns the completed Order DTO
};

// We will also need an endpoint to fetch order history later (Journey 6)
// export const fetchOrderHistory = async (userId) => {
//     const response = await axios.get(`${BASE_API_URL}/v1/orders`); 
//     return response.data;
// };