import { useState } from 'react';
import api from '../api';

export default function Payments() {
    const [amount, setAmount] = useState('2500000');
    const [status, setStatus] = useState({ isSubmitting: false, isSuccess: false });

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();
        setStatus({ isSubmitting: true, isSuccess: false });

        try {
            // FIX: Gunakan api instance (token dikirim otomatis dari interceptor)
            // FIX: Endpoint sesuai backend: /transaksi/buat
            await api.post('/transaksi/buat', {
                rekening_id:        1,
                jenis_transaksi_id: 8,  // 8 = Pembayaran UKT (DEBIT)
                jumlah:             parseInt(amount)
            });

            setStatus({ isSubmitting: false, isSuccess: true });
        } catch (error) {
            const pesan = error.response?.data?.pesan || 'Payment processing failed. Check server connection.';
            alert(pesan);
            setStatus({ isSubmitting: false, isSuccess: false });
        }
    };

    return (
        <div style={{ maxWidth: '600px' }}>
            <h4 className="fw-bold mb-1">Tuition Fee Payment</h4>
            <p className="text-muted small mb-4">Pay your semester tuition fee securely via direct balance deduction.</p>

            {status.isSuccess && (
                <div className="alert alert-success d-flex align-items-center gap-3 p-3 rounded-4 border-0 shadow-sm mb-4">
                    <i className="bi bi-check-circle-fill fs-3"></i>
                    <div>
                        <strong className="d-block">Payment Successful!</strong>
                        <span className="small">Your tuition fee has been processed and deducted from your account.</span>
                    </div>
                </div>
            )}

            <div className="card border-0 shadow-sm p-4 rounded-4">
                <form onSubmit={handlePaymentSubmit}>
                    <div className="mb-3">
                        <label className="form-label text-muted small fw-bold">Source Account</label>
                        <input type="text" className="form-control bg-light" value="Primary User Account" readOnly />
                    </div>
                    <div className="mb-3">
                        <label className="form-label text-muted small fw-bold">Beneficiary</label>
                        <input type="text" className="form-control bg-light" value="University Finance Dept." readOnly />
                    </div>
                    <div className="mb-4">
                        <label className="form-label text-muted small fw-bold">Amount to Pay (IDR)</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light fw-bold">Rp</span>
                            <input
                                type="number"
                                className="form-control fw-bold"
                                required
                                min="500"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="btn btn-danger w-100 py-2 fw-bold"
                        disabled={status.isSubmitting}
                    >
                        {status.isSubmitting
                            ? <span className="spinner-border spinner-border-sm me-2"></span>
                            : <i className="bi bi-credit-card me-2"></i>
                        }
                        {status.isSubmitting ? 'Processing...' : 'Pay Now'}
                    </button>
                </form>
            </div>
        </div>
    );
}
