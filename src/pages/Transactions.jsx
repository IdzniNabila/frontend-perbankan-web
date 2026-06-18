import React, { useState, useEffect } from 'react';
import axios from '../api'; // Pastikan konfigurasi interceptor axios dengan token Sanctum sudah benar

export default function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                // Sesuai endpoint API di backend Anda
                const response = await axios.get('/api/transactions?limit=20&days=30');
                if (response.data.status === 'success') {
                    setTransactions(response.data.data);
                }
            } catch (error) {
                console.error("Gagal mengambil data transaksi:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, []);

    // Helper untuk format Rupiah
    const formatRupiah = (number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(number);
    };

    // Helper untuk format Tanggal
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute:'2-digit'
        });
    };

    if (loading) return <div className="text-center p-5">Loading data transaksi...</div>;

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4">Riwayat Transaksi</h2>
            <div className="bg-white shadow rounded-lg overflow-hidden">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Waktu</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Referensi</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Jenis</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Nominal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.length === 0 ? (
                            <tr><td colSpan="4" className="text-center py-4 text-gray-500">Belum ada transaksi.</td></tr>
                        ) : (
                            transactions.map((trx) => (
                                <tr key={trx.id}>
                                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                        <p className="text-gray-900 whitespace-no-wrap">{formatDate(trx.waktu_transaksi)}</p>
                                    </td>
                                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                        <p className="text-gray-900 whitespace-no-wrap">{trx.kode_referensi}</p>
                                    </td>
                                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                        <span className={`relative inline-block px-3 py-1 font-semibold leading-tight ${trx.jenis_transaksi === 'KREDIT' ? 'text-green-900' : 'text-red-900'}`}>
                                            <span aria-hidden className={`absolute inset-0 opacity-50 rounded-full ${trx.jenis_transaksi === 'KREDIT' ? 'bg-green-200' : 'bg-red-200'}`}></span>
                                            <span className="relative">{trx.jenis_transaksi === 'KREDIT' ? 'Uang Masuk' : 'Uang Keluar'}</span>
                                        </span>
                                    </td>
                                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-right">
                                        <p className={`whitespace-no-wrap font-bold ${trx.jenis_transaksi === 'KREDIT' ? 'text-green-600' : 'text-red-600'}`}>
                                            {trx.jenis_transaksi === 'KREDIT' ? '+' : '-'}{formatRupiah(trx.nominal)}
                                        </p>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}