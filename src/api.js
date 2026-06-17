// src/api.js
import axios from 'axios';

// FIX: baseURL sudah include /api agar endpoint seperti /master/entitas langsung bisa dipanggil
const baseURL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

const api = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

// FIX: Gunakan 'auth_token' sebagai key (konsisten dengan Login.jsx yang set 'auth_token')
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
}, (error) => Promise.reject(error));

// Otomatis logout jika 401
api.interceptors.response.use((response) => response, (error) => {
    if (error.response?.status === 401) {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
    }
    return Promise.reject(error);
});

export default api;
