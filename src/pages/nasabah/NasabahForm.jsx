import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../api';
import Swal from 'sweetalert2';

const NasabahForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        nik: '',
        nama_lengkap: '',
        no_hp: ''
    });

    const isEditMode = Boolean(id);

    useEffect(() => {
        if (isEditMode) {
            // Fetch data nasabah jika dalam mode edit
            const fetchNasabah = async () => {
                try {
                    const response = await api.get(`/nasabah/${id}`);
                    setFormData({
                        nik: response.data.nik,
                        nama_lengkap: response.data.nama_lengkap,
                        no_hp: response.data.no_hp
                    });
                } catch (error) {
                    Swal.fire('Error', 'Gagal mengambil data nasabah', 'error');
                    navigate('/nasabah');
                }
            };
            fetchNasabah();
        }
    }, [id, navigate, isEditMode]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditMode) {
                // Perhatikan: endpoint update hanya menerima nama_lengkap dan no_hp di controller backend Anda
                await api.put(`/nasabah/${id}`, {
                    nama_lengkap: formData.nama_lengkap,
                    no_hp: formData.no_hp
                });
                Swal.fire('Sukses!', 'Data berhasil diupdate.', 'success');
            } else {
                await api.post('/nasabah', formData);
                Swal.fire('Sukses!', 'Nasabah baru berhasil ditambahkan.', 'success');
            }
            navigate('/nasabah');
        } catch (error) {
            Swal.fire('Gagal!', error.response?.data?.message || 'Terjadi kesalahan.', 'error');
        }
    };

    return (
        <div className="card shadow-sm mx-auto" style={{ maxWidth: '600px' }}>
            <div className="card-header bg-white">
                <h5 className="mb-0">{isEditMode ? 'Edit Nasabah' : 'Tambah Nasabah Baru'}</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">NIK</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            name="nik"
                            value={formData.nik}
                            onChange={handleChange}
                            required
                            disabled={isEditMode} // Disable NIK jika edit
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Nama Lengkap</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            name="nama_lengkap"
                            value={formData.nama_lengkap}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Nomor HP</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            name="no_hp"
                            value={formData.no_hp}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="d-flex justify-content-end gap-2 mt-4">
                        <Link to="/nasabah" className="btn btn-secondary">Batal</Link>
                        <button type="submit" className="btn btn-primary">Simpan Data</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NasabahForm;