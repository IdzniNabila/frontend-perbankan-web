import { useState } from 'react';
import axios from 'axios';

// Ganti URL ini dengan URL backend Laravel Anda (biasanya http://localhost:8000)
const API_URL = 'http://localhost:8000/api'; 

export function useAuth() {
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

    const login = async (username, password) => {
        try {
            const res = await axios.post(`${API_URL}/login`, { username, password });
            if (res.data.status === 'success') {
                localStorage.setItem('token', res.data.data.access_token);
                setIsAuthenticated(true);
                return { success: true };
            }
        } catch (error) {
            return { 
                success: false, 
                message: error.response?.data?.message || 'Login gagal' 
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
    };

    return { login, logout, isAuthenticated };
}