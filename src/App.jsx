import 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Transactions from './pages/Transactions';
import Payments from './pages/Payments';
import Scholarships from './pages/Scholarships';
import Transfer from './pages/Transfer';
import Navigasi from './components/Navigasi';
import Navbar from './components/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const ProtectedRoute = ({ children }) => {
    // PERBAIKAN: Ubah 'auth_token' menjadi 'token'
    const token = localStorage.getItem('token'); 
    
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return (
        <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
            <Navigasi />
            <div className="flex-grow-1 d-flex flex-column" style={{ marginLeft: '260px' }}>
                <Navbar />
                <div className="p-4 flex-grow-1 mt-5">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />

                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/transfer" element={<ProtectedRoute><Transfer /></ProtectedRoute>} />
                <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
                <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
                <Route path="/scholarships" element={<ProtectedRoute><Scholarships /></ProtectedRoute>} />

                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </Router>
    );
}