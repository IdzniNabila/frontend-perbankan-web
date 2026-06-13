import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import Swal from 'sweetalert2';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

const RekeningList = () => {
    const [rekening, setRekening] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRekening = async () => {
        try {
            const response = await api.get('/rekening');
            setRekening(response.data.data || []);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching rekening:', error);
        }
    };

    useEffect(() => {
        fetchRekening();
    }, []);

    const handleDelete = async (no_rekening) => {
        const confirm = await Swal.fire({
            title: 'Hapus Rekening?',
            text: "Data akan dihapus permanen!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Ya, hapus!'
        });

        if (confirm.isConfirmed) {
            try {
                await api.delete(`/rekening/${no_rekening}`);
                Swal.fire('Terhapus!', 'Rekening berhasil dihapus.', 'success');
                fetchRekening();
            } catch (error) {
                Swal.fire('Gagal!', 'Terjadi kesalahan.', 'error');
            }
        }
    };

    if (loading) return <div>Loading data...</div>;

    return (
        <div className="card shadow-sm">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Data Rekening</h5>
                <Link to="/rekening/create" className="btn btn-primary btn-sm">
                    <FaPlus className="me-1"/> Buat Rekening Baru
                </Link>
            </div>
            <div className="card-body">
                <div className="table-responsive">
                    <table className="table table-hover table-bordered">
                        <thead className="table-light">
                            <tr>
                                <th>No. Rekening</th>
                                <th>Nama Nasabah</th>
                                <th>Jenis</th>
                                <th>Cabang</th>
                                <th>Saldo</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rekening.length > 0 ? rekening.map((item) => (
                                <tr key={item.no_rekening}>
                                    <td className="fw-bold">{item.no_rekening}</td>
                                    <td>{item.nama_nasabah} <br/><small className="text-muted">NIK: {item.nik}</small></td>
                                    <td>{item.nama_jenis}</td>
                                    <td>{item.nama_cabang}</td>
                                    <td>Rp {Number(item.saldo).toLocaleString('id-ID')}</td>
                                    <td>
                                        <Link to={`/rekening/edit/${item.no_rekening}`} className="btn btn-warning btn-sm me-2 text-white">
                                            <FaEdit />
                                        </Link>
                                        <button onClick={() => handleDelete(item.no_rekening)} className="btn btn-danger btn-sm">
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="6" className="text-center">Belum ada data rekening</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default RekeningList;