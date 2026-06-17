// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const [accountInfo, setAccountInfo]   = useState(null);
    const [summaryStats, setSummaryStats] = useState([]);
    const [isLoading, setIsLoading]       = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // FIX: api sudah punya baseURL http://127.0.0.1:8000/api
                // Jadi cukup panggil '/master/entitas/1' bukan '/api/master/entitas/1'
                const resAccount = await api.get('/master/entitas/1');
                const resStats   = await api.get('/statistik/ringkasan');

                setAccountInfo(resAccount.data.data);
                setSummaryStats(resStats.data.data);
            } catch (error) {
                console.error('Dashboard fetch error:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(amount || 0);
    };

    const getCategoryTotal = (type) => {
        const stat = summaryStats.find(s => s.kategori === type);
        return stat ? stat.total_perputaran_uang : 0;
    };

    if (isLoading) return (
        <div className="text-center mt-5">
            <span className="spinner-border text-primary"></span>
        </div>
    );

    return (
        <div>
            <div className="mb-4">
                <h4 className="fw-bold text-dark mb-1">Financial Overview</h4>
                <p className="text-muted small">Monitor your institutional account balance and latest activities.</p>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-lg-6">
                    <div
                        className="card border-0 text-white shadow-sm p-4 h-100"
                        style={{ background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)', borderRadius: '15px' }}
                    >
                        <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                                <small className="text-light opacity-75" style={{ fontSize: '11px' }}>ACCOUNT HOLDER NAME</small>
                                <h5 className="fw-bold m-0">{accountInfo?.nama_entitas || 'N/A'}</h5>
                            </div>
                            <i className="bi bi-bank2 fs-2 text-white-50"></i>
                        </div>
                        <div className="mb-3">
                            <small className="text-light opacity-75" style={{ fontSize: '11px' }}>IDENTITY NUMBER</small>
                            <h4 className="fw-bold" style={{ letterSpacing: '2px' }}>
                                {accountInfo?.nomor_identitas || 'XXXX-XXXX'}
                            </h4>
                        </div>
                        <div>
                            <small className="text-light opacity-75" style={{ fontSize: '11px' }}>CATEGORY</small>
                            <p className="mb-0 fw-semibold">{accountInfo?.kategori || '-'}</p>
                        </div>
                    </div>
                </div>

                <div className="col-lg-6">
                    <div className="row g-3">
                        <div className="col-6">
                            <div className="card border-0 shadow-sm p-3 h-100" style={{ borderRadius: '12px' }}>
                                <div className="d-flex align-items-center gap-2 mb-2">
                                    <div className="bg-success bg-opacity-10 p-2 rounded-3">
                                        <i className="bi bi-arrow-down-circle text-success fs-5"></i>
                                    </div>
                                    <small className="text-muted fw-bold" style={{ fontSize: '11px' }}>TOTAL KREDIT</small>
                                </div>
                                <h6 className="fw-bold text-success mb-0">{formatCurrency(getCategoryTotal('KREDIT'))}</h6>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="card border-0 shadow-sm p-3 h-100" style={{ borderRadius: '12px' }}>
                                <div className="d-flex align-items-center gap-2 mb-2">
                                    <div className="bg-danger bg-opacity-10 p-2 rounded-3">
                                        <i className="bi bi-arrow-up-circle text-danger fs-5"></i>
                                    </div>
                                    <small className="text-muted fw-bold" style={{ fontSize: '11px' }}>TOTAL DEBIT</small>
                                </div>
                                <h6 className="fw-bold text-danger mb-0">{formatCurrency(getCategoryTotal('DEBIT'))}</h6>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="card border-0 shadow-sm p-3" style={{ borderRadius: '12px' }}>
                                <p className="text-muted small mb-2">Quick Actions</p>
                                <div className="d-flex gap-2">
                                    <Link to="/transactions" className="btn btn-outline-primary btn-sm">
                                        <i className="bi bi-receipt me-1"></i> Riwayat
                                    </Link>
                                    <Link to="/payments" className="btn btn-outline-danger btn-sm">
                                        <i className="bi bi-credit-card me-1"></i> Bayar UKT
                                    </Link>
                                    <Link to="/scholarships" className="btn btn-outline-success btn-sm">
                                        <i className="bi bi-cash-coin me-1"></i> Beasiswa
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
