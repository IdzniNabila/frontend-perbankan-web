import { useState } from 'react';
import axios from 'axios';

export default function Scholarships() {
    const [amount, setAmount] = useState('1500000');
    const [status, setStatus] = useState({ isSubmitting: false, isSuccess: false });

    const handleClaimSubmit = async (e) => {
        e.preventDefault();
        setStatus({ isSubmitting: true, isSuccess: false });

        try {
            const config = { headers: { Authorization: `Bearer ${localStorage.getItem('auth_token')}` } };
            
            await axios.post('http://127.0.0.1:8000/api/transaksi/buat', {
                rekening_id: 1, 
                jenis_transaksi_id: 9, 
                jumlah: amount
            }, config);
            
            setStatus({ isSubmitting: false, isSuccess: true });
        } catch (error) {
            alert("Failed to process claim. Check server connection.");
            setStatus({ isSubmitting: false, isSuccess: false });
        }
    };

    return (
        <div style={{ maxWidth: '600px' }}>
            <h4 className="fw-bold mb-1">Scholarship Disbursement</h4>
            <p className="text-muted small mb-4">Claim your approved institutional funds directly to your active balance.</p>

            {status.isSuccess && (
                <div className="alert alert-success d-flex align-items-center gap-3 p-3 rounded-4 border-0 shadow-sm mb-4">
                    <i className="bi bi-cash-coin fs-3"></i>
                    <div>
                        <strong className="d-block">Funds Disbursed!</strong>
                        <span className="small">Your funds have been successfully credited to your account balance.</span>
                    </div>
                </div>
            )}

            <div className="card border-0 shadow-sm p-4 rounded-4">
                <form onSubmit={handleClaimSubmit}>
                    <div className="mb-3">
                        <label className="form-label text-muted small fw-bold">Scholarship Program</label>
                        <select className="form-select bg-light" disabled>
                            <option>Academic Excellence Scholarship - Spring Semester</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label className="form-label text-muted small fw-bold">Claimable Amount (IDR)</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light fw-bold">Rp</span>
                            <input type="number" className="form-control fw-bold bg-light" readOnly value={amount} />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-success w-100 py-2 fw-bold" disabled={status.isSubmitting}>
                        {status.isSubmitting ? <span className="spinner-border spinner-border-sm"></span> : <><i className="bi bi-cloud-arrow-down me-2"></i> Claim Funds</>}
                    </button>
                </form>
            </div>
        </div>
    );
}