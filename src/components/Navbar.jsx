import 'react';

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand bg-white border-bottom shadow-sm fixed-top" style={{ marginLeft: '260px', height: '70px', zIndex: 999 }}>
            <div className="container-fluid px-4">
                <span className="navbar-text text-muted fw-semibold">
                    University Banking Portal
                </span>
                <div className="d-flex align-items-center gap-3 ms-auto">
                    <div className="text-end d-none d-md-block">
                        <small className="d-block text-muted" style={{ fontSize: '12px' }}>Active Session:</small>
                        <strong className="text-dark fs-6">Verified User</strong>
                    </div>
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold shadow-sm" style={{ width: '40px', height: '40px' }}>
                        U
                    </div>
                </div>
            </div>
        </nav>
    );
}