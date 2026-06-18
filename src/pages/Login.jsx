import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Swal from 'sweetalert2';

export default function Login() {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [localLoading, setLocalLoading] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  // Redirect otomatis jika pengguna sudah memiliki token aktif
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleInputChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLocalLoading(true);

    try {
      // Memanggil fungsi login dari useAuth (hanya butuh username & password)
      const result = await login(credentials.username, credentials.password);
      
      if (result.success) {
        Swal.fire({
            icon: 'success',
            title: 'Berhasil',
            text: 'Autentikasi berhasil, mengalihkan...',
            timer: 1500,
            showConfirmButton: false
        }).then(() => {
            navigate('/dashboard');
        });
      } else {
        Swal.fire('Login Gagal', result.message || 'Username atau password tidak valid', 'error');
      }
    } catch (error) {
      Swal.fire('Error Sistem', 'Tidak dapat terhubung ke server. Silakan coba lagi.', 'error');
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{ backgroundColor: '#F4F7F6' }}
    >
      <div
        className="card border-0"
        style={{
          width: '420px',
          borderRadius: '16px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
        }}
      >
        <div className="card-body p-5">
          <div className="text-center mb-5">
            <div
              className="d-inline-flex p-4 rounded-circle mb-3"
              style={{
                backgroundColor: '#0B132B',
                width: '80px',
                height: '80px',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <i
                className="bi bi-bank fs-1"
                style={{ color: '#D4AF37' }}
              />
            </div>
            <h3 className="fw-bold text-dark">Bank Kampus</h3>
            <p className="text-muted small">Sistem Banking Aman & Terpercaya</p>
          </div>

          <form onSubmit={handleLoginSubmit}>
            <div className="mb-4">
              <label className="form-label fw-bold text-dark">Username</label>
              <div className="input-group">
                <span
                  className="input-group-text"
                  style={{
                    backgroundColor: '#F4F7F6',
                    border: '1px solid #ddd',
                    borderRight: 'none',
                  }}
                >
                  <i
                    className="bi bi-person"
                    style={{ color: '#0B132B' }}
                  />
                </span>
                <input
                  type="text"
                  name="username"
                  className="form-control"
                  required
                  placeholder="Masukkan username"
                  value={credentials.username}
                  onChange={handleInputChange}
                  disabled={localLoading}
                  style={{
                    backgroundColor: '#F4F7F6',
                    border: '1px solid #ddd',
                    borderLeft: 'none',
                  }}
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="form-label fw-bold text-dark">Password</label>
              <div className="input-group">
                <span
                  className="input-group-text"
                  style={{
                    backgroundColor: '#F4F7F6',
                    border: '1px solid #ddd',
                    borderRight: 'none',
                  }}
                >
                  <i
                    className="bi bi-lock"
                    style={{ color: '#0B132B' }}
                  />
                </span>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  required
                  placeholder="Masukkan password"
                  value={credentials.password}
                  onChange={handleInputChange}
                  disabled={localLoading}
                  style={{
                    backgroundColor: '#F4F7F6',
                    border: '1px solid #ddd',
                    borderLeft: 'none',
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn w-100 py-3 fw-bold shadow-sm"
              disabled={localLoading}
              style={{
                backgroundColor: '#0B132B',
                color: 'white',
                borderRadius: '8px',
                fontSize: '16px',
                transition: 'all 0.3s'
              }}
            >
              {localLoading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  />
                  Memproses Login...
                </>
              ) : (
                <>
                  <i className="bi bi-box-arrow-in-right me-2" />
                  Masuk ke Akun
                </>
              )}
            </button>
          </form>

          {/* Menampilkan informasi kredensial yang benar sesuai database terbaru */}
          <div className="mt-4 pt-4 border-top text-center">
            <p className="text-muted small mb-1">
              Akun Mahasiswa: <code>admin_idzni</code> / <code>password</code>
            </p>
            <p className="text-muted small">
              Akun Organisasi: <code>himatif_uin</code> / <code>password</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}