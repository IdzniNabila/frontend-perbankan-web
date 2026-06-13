import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../api';
import Swal from 'sweetalert2';

const RekeningForm = () => {
    const { no_rekening } = useParams();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        no_rekening: '',
        id_nasabah: '',
        id_jenis_rekening: '',
        id_cabang: '',
        saldo: 0
    });

    const isEditMode = Boolean(no_rekening);

    useEffect(() => {
        if (isEditMode) {
            const fetchRekening = async () => {
                try {
                    const response = await api.get(`/rekening/${no_rekening}`);
                    setFormData({
                        no_rekening: response.data.no_rekening,
                        id_nasabah: response.data.id_nasabah,
                        id_jenis_rekening: response.data.id_jenis_rekening,
                        id_cabang: response.data.id_cabang,
                        saldo: response.data.saldo
                    });
                } catch (error) {
                    Swal.fire('Error', 'Data rekening tidak ditemukan', 'error');
                    navigate('/rekening');
                }
            };
            fetchRekening();
        }
    }, [no_rekening, navigate, isEditMode]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditMode) {
                await api.put(`/rekening/${no_rekening}`, {
                    id_jenis_rekening: formData.id_jenis_rekening,
                    id_cabang: formData.id_cabang,
                    saldo: formData.saldo
                });
                Swal.fire('Sukses!', 'Rekening diupdate.', 'success');
            } else {
                await api.post('/rekening', formData);
                Swal.fire('Sukses!', 'Rekening dibuat.', 'success');
            }
            navigate('/rekening');
        } catch (error) {
            Swal.fire('Gagal!', error.response?.data?.message || 'Terjadi kesalahan.', 'error');
        }
    };

    return (
        <div className="card shadow-sm mx-auto" style={{ maxWidth: '600px' }}>
            <div className="card-header bg-white">
                <h5 className="mb-0">{isEditMode ? 'Edit Rekening' : 'Buka Rekening Baru'}</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Nomor Rekening</label>
                        <input type="text" className="form-control" name="no_rekening" value={formData.no_rekening} onChange={handleChange} required disabled={isEditMode} />
                    </div>
                    {!isEditMode && (
                        <div className="mb-3">
                            <label className="form-label">ID Nasabah</label>
                            <input type="number" className="form-control" name="id_nasabah" value={formData.id_nasabah} onChange={handleChange} required />
                        </div>
                    )}
                    <div className="mb-3">
                        <label className="form-label">ID Jenis Rekening</label>
                        <input type="number" className="form-control" name="id_jenis_rekening" value={formData.id_jenis_rekening} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">ID Cabang</label>
                        <input type="number" className="form-control" name="id_cabang" value={formData.id_cabang} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Saldo Awal</label>
                        <input type="number" className="form-control" name="saldo" value={formData.saldo} onChange={handleChange} required />
                    </div>
                    <div className="d-flex justify-content-end gap-2 mt-4">
                        <Link to="/rekening" className="btn btn-secondary">Batal</Link>
                        <button type="submit" className="btn btn-primary">Simpan</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RekeningForm;