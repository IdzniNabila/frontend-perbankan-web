import { useState, useEffect } from 'react';
import api from '../api';
import SkeletonLoader from '../components/SkeletonLoader';
import useIdleLogout from '../hooks/useIdleLogout';

export default function Dashboard() {
  useIdleLogout();

  const [showSaldo, setShowSaldo] = useState(false);
  const [stats, setStats] = useState(null); // Data statistik dari Laravel
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // PANGGIL API SESUAI ROUTE LARAVEL YANG SUDAH KITA BUAT
      const [statsRes, transRes] = await Promise.all([
        api.get('/api/dashboard/stats'),
        api.get('/api/transactions?limit=5'),
      ]);

      setStats(statsRes.data.data);
      setTransactions(transRes.data.data);
    } catch (error) {
      console.error('Data gagal dimuat:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', minimumFractionDigits: 0
    }).format(amount || 0);
  };

  return (
    <div className="container-fluid">
      {/* CARD TOTAL SALDO */}
      <div className="row mb-4">
        <div className="col-md-12">
          <div className="card border-0 text-white" style={{ background: '#0B132B', borderRadius: '16px' }}>
            <div className="card-body p-5">
              <h5 className="opacity-75"><i className="bi bi-wallet2 me-2" /> Total Saldo Aktif</h5>
              <div className="d-flex justify-content-between align-items-center">
                <h2 className="fw-bold">{showSaldo ? formatCurrency(stats?.total_in - stats?.total_out + 750000) : 'Rp ●●●●●●●●'}</h2>
                <button className="btn btn-light" onClick={() => setShowSaldo(!showSaldo)}>
                  <i className={`bi ${showSaldo ? 'bi-eye-slash' : 'bi-eye'}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIWAYAT TRANSAKSI & REKENING */}
      <div className="row">
        <div className="col-md-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white p-4"><h5>Riwayat Transaksi</h5></div>
            <div className="card-body p-0">
              {loading ? <SkeletonLoader count={5} /> : (
                <ul className="list-group list-group-flush">
                  {transactions.map(tx => (
                    <li key={tx.id} className="list-group-item p-4 d-flex justify-content-between">
                      <div>
                        <h6 className="fw-bold">{tx.jenis_transaksi === 'DEBIT' ? '📤 Pengeluaran' : '📥 Pemasukan'}</h6>
                        <small className="text-muted">{tx.keterangan} | {new Date(tx.waktu_transaksi).toLocaleDateString()}</small>
                      </div>
                      <h6 className={tx.jenis_transaksi === 'DEBIT' ? 'text-danger' : 'text-success'}>
                        {tx.jenis_transaksi === 'DEBIT' ? '-' : '+'}{formatCurrency(tx.nominal)}
                      </h6>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
        
        {/* SIDEBAR REKENING */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm bg-light">
            <div className="card-body">
              <h5>Rekening Anda</h5>
              <div className="p-3 bg-white rounded border mt-3">
                <p className="mb-0 fw-bold">88012050111</p>
                <small className="text-muted">Dompet Reguler Mahasiswa</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}