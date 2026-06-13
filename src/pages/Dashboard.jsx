// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const [accountInfo, setAccountInfo] = useState(null);
    const [summaryStats, setSummaryStats] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${localStorage.getItem('auth_token')}` } };
                const resAccount = await axios.get('http://127.0.0.1:8000/api/master/entitas/1', config);
                const resStats = await axios.get('http://127.0.0.1:8000/api/statistik/ringkasan', config);
                
                setAccountInfo(resAccount.data.data);
                setSummaryStats(resStats.data.data);
            } catch (error) {
                console.error("Error fetching dashboard details:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
    };

    const getCategoryTotal = (type) => {
        const stat = summaryStats.find(s => s.kategori === type);
        return stat ? stat.total_perputaran_uang : 0;
    };

    if (isLoading) return <div className="text-center mt-5"><span className="spinner-border text-primary"></span></div>;

    return (
        <div>
            <div className="mb-4">
                <h4 className="fw-bold text-dark mb-1">Financial Overview</h4>
                <p className="text-muted small">Monitor your institutional account balance and latest activities.</p>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-lg-6">
                    <div className="card border-0 text-white shadow-sm p-4 h-100" style={{ background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)', borderRadius: '15px' }}>
                        <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                                <small className="text-light opacity-75" style={{ fontSize: '11px' }}>ACCOUNT HOLDER NAME</small>
                                <h5 className="fw-bold m-0">{accountInfo?.nama_entitas || 'N/A'}</h5>
                            </div>
                            <i className="bi bi-sim fs-2 text-white-50"></i>
                        </div>
                        <div className="mb-4">
                            <small className="text-light opacity-75" style={{ fontSize: '11px' }}>IDENTITY NUMBER</small>
                            <h4 className="fw-bold" style={{ letterSpacing: '2px' }}>{accountInfo?.nomor_identitas || 'XXXX-XXXX-XXXX'}</h4>
                        </div>
                        <div className="d-flex justify-content-between align-items-end">
                            <div>
                                <small className="text-light opacity-75" style={{ fontSize: '11px' }}>ESTIMATED BALANCE</small>
                                <h3 className="fw-bold m-0">Rp 5.750.000</h3>
                            </div>
                            <span className="badge bg-light text-primary fw-bold px-3 py-2 rounded-pill">{accountInfo?.kategori || 'User'}</span>
                        </div>
                    </div>
                </div>

                <div className="col-lg-6">
                    <div className="row g-4 h-100">
                        <div className="col-sm-6">
                            <div className="card border-0 shadow-sm p-3 h-100 rounded-4">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className="bg-success bg-opacity-10 text-success p-3 rounded-circle"><i className="bi bi-arrow-down-left fs-4"></i></div>
                                    <div>
                                        <small className="text-muted d-block" style={{ fontSize: '12px' }}>TOTAL IN (CREDIT)</small>
                                        <h5 className="fw-bold text-success m-0">{formatCurrency(getCategoryTotal('KREDIT'))}</h5>
                                    </div>
                                </div>
                                <small className="text-muted mt-auto pt-2 border-top">Accumulated incoming funds.</small>
                            </div>
                        </div>
                        <div className="col-sm-6">
                            <div className="card border-0 shadow-sm p-3 h-100 rounded-4">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className="bg-danger bg-opacity-10 text-danger p-3 rounded-circle"><i className="bi bi-arrow-up-right fs-4"></i></div>
                                    <div>
                                        <small className="text-muted d-block" style={{ fontSize: '12px' }}>TOTAL OUT (DEBIT)</small>
                                        <h5 className="fw-bold text-danger m-0">{formatCurrency(getCategoryTotal('DEBIT'))}</h5>
                                    </div>
                                </div>
                                <small className="text-muted mt-auto pt-2 border-top">Accumulated outgoing expenses.</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <h5 className="fw-bold mb-3 mt-5">Quick Actions</h5>
            <div className="row g-3">
                <div className="col-md-4">
                    <Link to="/payments" className="text-decoration-none">
                        <div className="card border-0 shadow-sm p-3 rounded-4">
                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-3"><i className="bi bi-receipt fs-4"></i></div>
                                <div><strong className="text-dark d-block">Pay Tuition</strong><small className="text-muted">Direct balance deduction</small></div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-md-4">
                    <Link to="/transactions" className="text-decoration-none">
                        <div className="card border-0 shadow-sm p-3 rounded-4">
                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-warning bg-opacity-10 text-warning p-3 rounded-3"><i className="bi bi-journals fs-4"></i></div>
                                <div><strong className="text-dark d-block">Transactions</strong><small className="text-muted">View complete history</small></div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-md-4">
                    <Link to="/scholarships" className="text-decoration-none">
                        <div className="card border-0 shadow-sm p-3 rounded-4">
                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-success bg-opacity-10 text-success p-3 rounded-3"><i className="bi bi-mortarboard fs-4"></i></div>
                                <div><strong className="text-dark d-block">Claim Funds</strong><small className="text-muted">Scholarship disbursement</small></div>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}