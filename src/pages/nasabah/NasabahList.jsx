import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import Swal from 'sweetalert2';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

const NasabahList = () => {
    const [nasabah, setNasabah] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchNasabah = async () => {
        try {
            const response = await api.get('/nasabah');
            // Backend mereturn paginasi, datanya ada di response.data.data
            setNasabah(response.data.data || []);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching nasabah:', error);
        }
    };

    useEffect(() => {
        fetchNasabah();
    }, []);

    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
            title: 'Apakah Anda yakin?',
            text: "Data nasabah akan dihapus permanen!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Ya, hapus!'
        });

        if (confirm.isConfirmed) {
            try {
                await api.delete(`/nasabah/${id}`);
                Swal.fire('Terhapus!', 'Data nasabah berhasil dihapus.', 'success');
                fetchNasabah(); // Refresh data
            } catch (error) {
                Swal.fire('Gagal!', 'Terjadi kesalahan saat menghapus data.', 'error');
            }
        }
    };

    if (loading) return <div>Loading data...</div>;

    return (
        <div className="card shadow-sm">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Daftar Nasabah</h5>
                <Link to="/nasabah/create" className="btn btn-primary btn-sm">
                    <FaPlus className="me-1"/> Tambah Nasabah
                </Link>
            </div>
            <div className="card-body">
                <div className="table-responsive">
                    <table className="table table-hover table-bordered">
                        <thead className="table-light">
                            <tr>
                                <th>No</th>
                                <th>NIK</th>
                                <th>Nama Lengkap</th>
                                <th>No. HP</th>
                                <th width="150px">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {nasabah.length > 0 ? nasabah.map((item, index) => (
                                <tr key={item.id}>
                                    <td>{index + 1}</td>
                                    <td>{item.nik}</td>
                                    <td>{item.nama_lengkap}</td>
                                    <td>{item.no_hp}</td>
                                    <td>
                                        <Link to={`/nasabah/edit/${item.id}`} className="btn btn-warning btn-sm me-2 text-white">
                                            <FaEdit />
                                        </Link>
                                        <button onClick={() => handleDelete(item.id)} className="btn btn-danger btn-sm">
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="text-center">Belum ada data nasabah</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default NasabahList;