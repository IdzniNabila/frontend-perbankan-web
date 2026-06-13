import 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Navigasi() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            const token = localStorage.getItem('auth_token');
            await axios.post('http://127.0.0.1:8000/api/logout', {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            localStorage.removeItem('auth_token');
            navigate('/login');
        }
    };

    return (
        <div className="bg-white border-end shadow-sm p-3 d-flex flex-column position-fixed h-100" style={{ width: '260px', zIndex: 1000 }}>
            <div className="d-flex align-items-center mb-4 mt-2 px-2 gap-3">
                <div className="bg-primary text-white rounded-4 d-flex justify-content-center align-items-center shadow-sm" style={{ width: '45px', height: '45px' }}>
                    <i className="bi bi-bank2 fs-4"></i>
                </div>
                <div>
                    <h5 className="fw-bolder text-dark m-0" style={{ letterSpacing: '0.5px' }}>Serene</h5>
                    <span className="text-primary fw-semibold small">Scholar Portal</span>
                </div>
            </div>
            
            <p className="text-muted small fw-bold px-3 mb-2 mt-2" style={{ fontSize: '11px', letterSpacing: '1px' }}>MAIN NAVIGATION</p>

            <ul className="nav flex-column mb-auto gap-2">
                <li className="nav-item">
                    <NavLink to="/dashboard" className={({isActive}) => `nav-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 fw-semibold ${isActive ? 'bg-primary bg-opacity-10 text-primary' : 'text-secondary text-opacity-75 hover-bg-light'}`} style={{ transition: '0.2s' }}>
                        <i className="bi bi-grid-1x2-fill fs-5"></i> Dashboard
                    </NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/profile" className={({isActive}) => `nav-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 fw-semibold ${isActive ? 'bg-primary bg-opacity-10 text-primary' : 'text-secondary text-opacity-75 hover-bg-light'}`} style={{ transition: '0.2s' }}>
                        <i className="bi bi-person-bounding-box fs-5"></i> Profile
                    </NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/transactions" className={({isActive}) => `nav-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 fw-semibold ${isActive ? 'bg-primary bg-opacity-10 text-primary' : 'text-secondary text-opacity-75 hover-bg-light'}`} style={{ transition: '0.2s' }}>
                        <i className="bi bi-receipt fs-5"></i> Transactions
                    </NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/payments" className={({isActive}) => `nav-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 fw-semibold ${isActive ? 'bg-primary bg-opacity-10 text-primary' : 'text-secondary text-opacity-75 hover-bg-light'}`} style={{ transition: '0.2s' }}>
                        <i className="bi bi-credit-card-2-front-fill fs-5"></i> Payments
                    </NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/scholarships" className={({isActive}) => `nav-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 fw-semibold ${isActive ? 'bg-primary bg-opacity-10 text-primary' : 'text-secondary text-opacity-75 hover-bg-light'}`} style={{ transition: '0.2s' }}>
                        <i className="bi bi-award-fill fs-5"></i> Scholarships
                    </NavLink>
                </li>
            </ul>
            
            <div className="mt-auto pt-3 border-top">
                <button onClick={handleLogout} className="btn btn-light text-danger w-100 d-flex align-items-center justify-content-center gap-2 py-2 rounded-3 fw-bold shadow-sm" style={{ transition: '0.2s' }}>
                    <i className="bi bi-box-arrow-right fs-5"></i> Sign Out
                </button>
            </div>
        </div>
    );
}