import { useEffect, useState } from 'react';
import api from '../api';

export default function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const [currentPage, setCurrentPage]   = useState(1);
    const [totalPages, setTotalPages]     = useState(1);
    const [isLoading, setIsLoading]       = useState(true);

    useEffect(() => {
        const fetchTransactions = async () => {
            setIsLoading(true);
            try {
                // FIX: Gunakan api instance (sudah ada token di header otomatis)
                // FIX: URL tanpa /api prefix karena sudah ada di baseURL
                // FIX: rekening_id=1 untuk demo; idealnya dari state login user
                const res = await api.get(`/transaksi/riwayat/1?page=${currentPage}`);

                // FIX: Backend mengembalikan {status, data: {data: [...], last_page: ...}}
                setTransactions(res.data.data.data || []);
                setTotalPages(res.data.data.last_page || 1);
            } catch (error) {
                console.error('Failed to fetch transaction records:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchTransactions();
    }, [currentPage]);

    return (
        <div className="card border-0 shadow-sm p-4 rounded-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h4 className="fw-bold text-dark mb-1">Transaction Ledger</h4>
                    <p className="text-muted small m-0">A detailed chronological log of your financial activities.</p>
                </div>
                {isLoading && <span className="spinner-border spinner-border-sm text-primary"></span>}
            </div>

            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-light text-secondary" style={{ fontSize: '13px' }}>
                        <tr>
                            <th>DATE & TIME</th>
                            <th>REFERENCE CODE</th>
                            <th>TRANSACTION TYPE</th>
                            <th className="text-end">AMOUNT (IDR)</th>
                        </tr>
                    </thead>
                    <tbody style={{ fontSize: '14px' }}>
                        {transactions.length === 0 && !isLoading ? (
                            <tr>
                                <td colSpan="4" className="text-center py-4 text-muted">
                                    No transactions found.
                                </td>
                            </tr>
                        ) : (
                            transactions.map((item) => (
                                <tr key={item.transaksi_id}>
                                    <td className="text-muted">
                                        {new Date(item.tanggal_transaksi).toLocaleString('id-ID')}
                                    </td>
                                    <td className="font-monospace fw-bold">{item.kode_referensi}</td>
                                    <td>
                                        <span className={`badge px-3 py-2 rounded-pill ${
                                            item.kategori === 'KREDIT'
                                                ? 'bg-success bg-opacity-10 text-success'
                                                : 'bg-danger bg-opacity-10 text-danger'
                                        }`}>
                                            {item.jenis_transaksi}
                                        </span>
                                    </td>
                                    <td className={`text-end fw-bold ${item.kategori === 'KREDIT' ? 'text-success' : 'text-danger'}`}>
                                        {item.kategori === 'KREDIT' ? '+' : '-'}
                                        {new Intl.NumberFormat('id-ID', {
                                            style: 'currency',
                                            currency: 'IDR',
                                            maximumFractionDigits: 0
                                        }).format(item.jumlah)}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="d-flex justify-content-center gap-2 mt-3">
                    <button
                        className="btn btn-outline-secondary btn-sm"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(p => p - 1)}
                    >
                        &laquo; Prev
                    </button>
                    <span className="btn btn-light btn-sm disabled">
                        {currentPage} / {totalPages}
                    </span>
                    <button
                        className="btn btn-outline-secondary btn-sm"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(p => p + 1)}
                    >
                        Next &raquo;
                    </button>
                </div>
            )}
        </div>
    );
}
