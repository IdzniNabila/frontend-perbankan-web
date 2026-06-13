import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import Swal from 'sweetalert2';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

const MutasiList = () => {
    const [mutasi, setMutasi] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMutasi = async () => {
        try {
            const response = await api.get('/mutasi');
            setMutasi(response.data.data || []);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching mutasi:', error);
        }
    };

    useEffect(() => {
        fetchMutasi();
    }, []);

    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
            title: 'Hapus Transaksi?',
            text: "Data transaksi tidak bisa dikembalikan!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Ya, hapus!'
        });

        if (confirm.isConfirmed) {
            try {
                await api.delete(`/mutasi/${id}`);
                Swal.fire('Terhapus!', 'Transaksi dihapus.', 'success');
                fetchMutasi();
            } catch (error) {
                Swal.fire('Gagal!', 'Terjadi kesalahan.', 'error');
            }
        }
    };

    if (loading) return <div>Loading data...</div>;

    return (
        <div className="card shadow-sm">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Mutasi Transaksi</h5>
                <Link to="/mutasi/create" className="btn btn-primary btn-sm">
                    <FaPlus className="me-1"/> Catat Transaksi
                </Link>
            </div>
            <div className="card-body">
                <div className="table-responsive">
                    <table className="table table-hover table-bordered">
                        <thead className="table-light">
                            <tr>
                                <th>Tanggal</th>
                                <th>No. Rekening</th>
                                <th>Nama Nasabah</th>
                                <th>Jenis Transaksi</th>
                                <th>Nominal</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mutasi.length > 0 ? mutasi.map((item) => (
                                <tr key={item.id}>
                                    <td>{new Date(item.tanggal_transaksi).toLocaleString('id-ID')}</td>
                                    <td>{item.no_rekening}</td>
                                    <td>{item.nama_nasabah}</td>
                                    <td>
                                        <span className={`badge ${item.tipe === 'masuk' ? 'bg-success' : 'bg-danger'}`}>
                                            {item.nama_transaksi.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className={item.tipe === 'masuk' ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                                        {item.tipe === 'masuk' ? '+' : '-'} Rp {Number(item.nominal).toLocaleString('id-ID')}
                                    </td>
                                    <td>
                                        <Link to={`/mutasi/edit/${item.id}`} className="btn btn-warning btn-sm me-2 text-white">
                                            <FaEdit />
                                        </Link>
                                        <button onClick={() => handleDelete(item.id)} className="btn btn-danger btn-sm">
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="6" className="text-center">Belum ada transaksi</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MutasiList;