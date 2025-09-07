// src/api/axios.js
import axios from 'axios';
import { API_BASE_URL } from '@env'; // Import from .env

console.log('=================api', API_BASE_URL);
// Create an Axios instance

const apiInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 100000, // Optional: timeout in milliseconds
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    withCredentials: true,
});

export default apiInstance;


