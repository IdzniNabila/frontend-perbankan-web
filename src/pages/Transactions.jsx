import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchTransactions = async () => {
            setIsLoading(true);
            try {
                const config = { headers: { Authorization: `Bearer ${localStorage.getItem('auth_token')}` } };
                const res = await axios.get(`http://127.0.0.1:8000/api/transaksi/riwayat/1?page=${currentPage}`, config);
                
                setTransactions(res.data.data.data);
                setTotalPages(res.data.data.last_page);
            } catch (error) {
                console.error("Failed to fetch transaction records.");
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
                            <tr><td colSpan="4" className="text-center py-4 text-muted">No transactions found.</td></tr>
                        ) : (
                            transactions.map((item) => (
                                <tr key={item.transaksi_id}>
                                    <td className="text-muted">{new Date(item.tanggal_transaksi).toLocaleString('en-US')}</td>
                                    <td className="font-monospace fw-bold">{item.kode_referensi}</td>
                                    <td>
                                        <span className={`badge ${item.kategori === 'KREDIT' ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'} px-3 py-2 rounded-pill`}>
                                            <i className={`bi ${item.kategori === 'KREDIT' ? 'bi-box-arrow-in-down-left' : 'bi-box-arrow-up-right'} me-1`}></i>
                                            {item.jenis_transaksi}
                                        </span>
                                    </td>
                                    <td className={`text-end fw-bold ${item.kategori === 'KREDIT' ? 'text-success' : 'text-danger'}`}>
                                        {item.kategori === 'KREDIT' ? '+' : '-'} Rp {parseFloat(item.jumlah).toLocaleString('id-ID')}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {totalPages > 1 && (
                <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                    <small className="text-muted">Page {currentPage} of {totalPages}</small>
                    <div className="btn-group">
                        <button className="btn btn-sm btn-outline-secondary" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
                            <i className="bi bi-chevron-left"></i> Prev
                        </button>
                        <button className="btn btn-sm btn-outline-secondary" disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>
                            Next <i className="bi bi-chevron-right"></i>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}