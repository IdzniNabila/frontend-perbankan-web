import { useState, useEffect } from 'react';
import api from '../api';
import SkeletonLoader from '../components/SkeletonLoader';
import useIdleLogout from '../hooks/useIdleLogout';

export default function Dashboard() {
  useIdleLogout();

  const [showSaldo, setShowSaldo] = useState(false);
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [accountsRes, transactionsRes] = await Promise.all([
        api.get('/v1/accounts'),
        api.get('/v1/transactions?limit=5&page=1'),
      ]);

      setAccounts(accountsRes.data?.data || []);
      setTransactions(transactionsRes.data?.data || []);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getTotalBalance = () => {
    return accounts.reduce((sum, acc) => sum + (parseFloat(acc.saldo) || 0), 0);
  };

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-md-12">
          <div
            className="card border-0"
            style={{
              background: 'linear-gradient(135deg, #0B132B 0%, #1C2541 100%)',
              borderRadius: '16px',
              boxShadow: '0 10px 40px rgba(11, 19, 43, 0.3)',
              color: 'white',
            }}
          >
            <div className="card-body p-5">
              <h5 className="text-white-50 mb-3 opacity-75">
                <i className="bi bi-wallet2 me-2" />
                Total Saldo Aktif
              </h5>
              <div className="d-flex justify-content-between align-items-center">
                <h2 className="mb-0 fw-bold" style={{ fontSize: '32px' }}>
                  {showSaldo
                    ? formatCurrency(getTotalBalance())
                    : 'Rp ●●●●●●●●'}
                </h2>
                <button
                  className="btn btn-light"
                  onClick={() => setShowSaldo(!showSaldo)}
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    padding: 0,
                  }}
                >
                  {showSaldo ? (
                    <i className="bi bi-eye-slash" style={{ color: '#0B132B' }} />
                  ) : (
                    <i className="bi bi-eye" style={{ color: '#0B132B' }} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-8">
          <div
            className="card border-0"
            style={{
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            }}
          >
            <div
              className="card-header border-0 p-4"
              style={{
                backgroundColor: '#0B132B',
                color: 'white',
                borderRadius: '12px 12px 0 0',
              }}
            >
              <h5 className="mb-0">
                <i className="bi bi-clock-history me-2" />
                Riwayat Transaksi Terbaru
              </h5>
            </div>

            <div className="card-body p-0">
              {loading ? (
                <div className="p-4">
                  <SkeletonLoader count={5} type="transaction" />
                </div>
              ) : transactions.length === 0 ? (
                <div className="p-5 text-center">
                  <i
                    className="bi bi-inbox"
                    style={{
                      fontSize: '48px',
                      color: '#ddd',
                    }}
                  />
                  <p className="text-muted mt-3 mb-0">
                    Tidak ada transaksi
                  </p>
                </div>
              ) : (
                <ul className="list-group list-group-flush">
                  {transactions.map((tx) => (
                    <li
                      key={tx.id}
                      className="list-group-item p-4 d-flex justify-content-between align-items-center"
                      style={{ borderColor: '#f0f0f0' }}
                    >
                      <div>
                        <h6 className="mb-1 fw-bold text-dark">
                          {tx.jenis_transaksi === 'DEBIT'
                            ? '📤 Pengeluaran'
                            : '📥 Pemasukan'}
                        </h6>
                        <small className="text-muted">
                          {tx.keterangan}
                        </small>
                        <br />
                        <small className="text-muted">
                          {new Date(tx.waktu_transaksi).toLocaleString('id-ID')}
                        </small>
                      </div>
                      <div className="text-end">
                        <h6
                          className="mb-0 fw-bold"
                          style={{
                            color:
                              tx.jenis_transaksi === 'DEBIT'
                                ? '#dc3545'
                                : '#28a745',
                          }}
                        >
                          {tx.jenis_transaksi === 'DEBIT' ? '-' : '+'}
                          {formatCurrency(tx.nominal)}
                        </h6>
                        <small className="text-muted">
                          Saldo: {formatCurrency(tx.saldo_setelah)}
                        </small>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="card border-0"
            style={{
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              backgroundColor: '#F4F7F6',
            }}
          >
            <div className="card-header border-0 p-4" style={{ backgroundColor: 'transparent' }}>
              <h5 className="mb-0 text-dark">
                <i className="bi bi-credit-card me-2" />
                Rekening Anda
              </h5>
            </div>

            <div className="card-body p-4">
              {loading ? (
                <SkeletonLoader count={2} type="account" />
              ) : accounts.length === 0 ? (
                <p className="text-muted small mb-0">Tidak ada rekening</p>
              ) : (
                <div className="list-group list-group-flush">
                  {accounts.map((account) => (
                    <a
                      key={account.id}
                      href="#"
                      className="list-group-item list-group-item-action border-0 p-3 mb-2"
                      style={{
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        border: '1px solid #e0e0e0',
                      }}
                    >
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h6 className="mb-1 fw-bold text-dark">
                            {account.nomor_rekening}
                          </h6>
                          <small className="text-muted">
                            {account.jenis_rekening}
                          </small>
                        </div>
                        <span
                          className="badge"
                          style={{
                            backgroundColor:
                              account.status === 'aktif'
                                ? '#28a745'
                                : '#6c757d',
                            color: 'white',
                          }}
                        >
                          {account.status}
                        </span>
                      </div>
                      <h6 className="mb-0 mt-2 fw-bold text-dark">
                        {showSaldo
                          ? formatCurrency(account.saldo)
                          : 'Rp ***'}
                      </h6>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div
            className="card border-0 mt-4"
            style={{
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              backgroundColor: '#fff3cd',
            }}
          >
            <div className="card-body p-4">
              <h6 className="mb-2 text-dark">
                <i className="bi bi-info-circle me-2" />
                Informasi Penting
              </h6>
              <small className="text-dark">
                Pastikan password dan PIN Anda tetap rahasia.
                Jangan pernah membagikan informasi login kepada siapapun.
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
