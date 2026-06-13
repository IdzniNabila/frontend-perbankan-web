// src/api.js
import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

// 1. Setup baseURL ke backend Laravel
const api = axios.create({
    baseURL, 
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
    withCredentials: true, // Jika backend menggunakan cookie untuk auth
});

// 2. Otomatis kirim token di setiap request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
}, (error) => Promise.reject(error));

// 3. Otomatis logout jika token tidak valid/expired (Error 401)
api.interceptors.response.use((response) => response, (error) => {
    if (error.response?.status === 401) {
        localStorage.removeItem('access_token');
        window.location.href = '/'; 
    }
    return Promise.reject(error);
});

export default api;