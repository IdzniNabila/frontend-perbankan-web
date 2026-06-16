import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [status, setStatus] = useState({ isLoading: false, errorMessage: '' });
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setStatus({ isLoading: true, errorMessage: '' });

        try {
            const response = await axios.post('/api/login', credentials);
            console.log('Login response:', response.data);
            if (response.data.status === 'Sukses') {
                localStorage.setItem('access_token', response.data.token);
                navigate('/dashboard');
            }
        } catch (error) {
            console.error('Login error:', error);
            let message = error.response?.data?.pesan || 'Server connection failed.';
            if (error.response?.status === 429) message = 'Too many requests. Please wait 1 minute.';
            setStatus({ isLoading: false, errorMessage: message });
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center vh-100" style={{ backgroundColor: '#eef2f5' }}>
            <div className="card shadow-lg border-0 p-4" style={{ width: '400px', borderRadius: '15px' }}>
                <div className="text-center mb-4 mt-2">
                    <div className="bg-primary text-white rounded-3 d-inline-flex p-3 shadow-sm mb-3">
                        <i className="bi bi-bank fs-2"></i>
                    </div>
                    <h4 className="fw-bold text-dark mb-1">Portal Login</h4>
                    <p className="text-muted small">Serene Scholar Banking System</p>
                </div>

                {status.errorMessage && (
                    <div className="alert alert-danger py-2 small d-flex align-items-center gap-2">
                        <i className="bi bi-exclamation-circle-fill"></i> {status.errorMessage}
                    </div>
                )}

                <form onSubmit={handleLoginSubmit}>
                    <div className="mb-3">
                        <label className="form-label text-secondary small fw-bold">Username</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light text-muted"><i className="bi bi-person"></i></span>
                            <input type="text" name="username" className="form-control bg-light" required placeholder="Enter username" onChange={handleInputChange} />
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className="form-label text-secondary small fw-bold">Password</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light text-muted"><i className="bi bi-lock"></i></span>
                            <input type="password" name="password" className="form-control bg-light" required placeholder="Enter password" onChange={handleInputChange} />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary w-100 fw-bold py-2 mb-2" disabled={status.isLoading}>
                        {status.isLoading ? <span className="spinner-border spinner-border-sm"></span> : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    );
}