import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../api';
import Swal from 'sweetalert2';

const MutasiForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        no_rekening: '',
        id_jenis_transaksi: '',
        nominal: 0
    });

    const isEditMode = Boolean(id);

    useEffect(() => {
        if (isEditMode) {
            const fetchMutasi = async () => {
                try {
                    const response = await api.get(`/mutasi/${id}`);
                    setFormData({
                        no_rekening: response.data.no_rekening,
                        id_jenis_transaksi: response.data.id_jenis_transaksi,
                        nominal: response.data.nominal
                    });
                } catch (error) {
                    Swal.fire('Error', 'Data transaksi tidak ditemukan', 'error');
                    navigate('/mutasi');
                }
            };
            fetchMutasi();
        }
    }, [id, navigate, isEditMode]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditMode) {
                // Sesuai controller, update mutasi hanya update nominal
                await api.put(`/mutasi/${id}`, { nominal: formData.nominal });
                Swal.fire('Sukses!', 'Koreksi transaksi berhasil.', 'success');
            } else {
                await api.post('/mutasi', formData);
                Swal.fire('Sukses!', 'Transaksi berhasil dicatat.', 'success');
            }
            navigate('/mutasi');
        } catch (error) {
            Swal.fire('Gagal!', error.response?.data?.message || 'Terjadi kesalahan.', 'error');
        }
    };

    return (
        <div className="card shadow-sm mx-auto" style={{ maxWidth: '600px' }}>
            <div className="card-header bg-white">
                <h5 className="mb-0">{isEditMode ? 'Koreksi Transaksi' : 'Catat Transaksi Baru'}</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Nomor Rekening</label>
                        <input type="text" className="form-control" name="no_rekening" value={formData.no_rekening} onChange={handleChange} required disabled={isEditMode} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">ID Jenis Transaksi</label>
                        <input type="number" className="form-control" name="id_jenis_transaksi" value={formData.id_jenis_transaksi} onChange={handleChange} required disabled={isEditMode} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Nominal (Rp)</label>
                        <input type="number" className="form-control" name="nominal" value={formData.nominal} onChange={handleChange} required />
                    </div>
                    <div className="d-flex justify-content-end gap-2 mt-4">
                        <Link to="/mutasi" className="btn btn-secondary">Batal</Link>
                        <button type="submit" className="btn btn-primary">Simpan Transaksi</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MutasiForm;