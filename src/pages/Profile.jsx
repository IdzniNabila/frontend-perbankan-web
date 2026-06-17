import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Profile() {
    const [profileData, setProfileData] = useState(null);
    const [isLoading, setIsLoading]     = useState(true);

    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                // FIX: Gunakan api instance (token otomatis, tanpa hardcode URL)
                const res = await api.get('/master/entitas/1');
                setProfileData(res.data.data);
            } catch (error) {
                console.error('Failed to load profile data:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProfileData();
    }, []);

    if (isLoading) return (
        <div className="text-center mt-5">
            <span className="spinner-border text-primary"></span>
        </div>
    );

    return (
        <div style={{ maxWidth: '800px' }}>
            <h4 className="fw-bold mb-1">User Profile</h4>
            <p className="text-muted small mb-4">Manage your institutional account details and identity.</p>

            <div className="card border-0 shadow-sm p-4 rounded-4">
                <div className="d-flex align-items-center gap-4 border-bottom pb-4 mb-4">
                    <div
                        className="bg-primary text-white rounded-circle d-flex justify-content-center align-items-center fs-1 fw-bold"
                        style={{ width: '80px', height: '80px' }}
                    >
                        {profileData ? profileData.nama_entitas.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div>
                        <h4 className="fw-bold mb-1">{profileData?.nama_entitas || 'Unknown User'}</h4>
                        <span className="badge bg-primary bg-opacity-10 text-primary fw-bold px-3 py-2 rounded-pill">
                            Status: {profileData?.kategori || 'N/A'}
                        </span>
                    </div>
                </div>

                <div className="row g-4">
                    <div className="col-md-6">
                        <label className="form-label text-muted small fw-bold mb-1">Identity Number (NIM/NIP)</label>
                        <input
                            type="text"
                            className="form-control bg-light"
                            readOnly
                            value={profileData?.nomor_identitas || '-'}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label text-muted small fw-bold mb-1">Category</label>
                        <input
                            type="text"
                            className="form-control bg-light"
                            readOnly
                            value={profileData?.kategori || '-'}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label text-muted small fw-bold mb-1">System Access Level</label>
                        <input
                            type="text"
                            className="form-control bg-light"
                            readOnly
                            value="Verified Account"
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label text-muted small fw-bold mb-1">Registered Branch</label>
                        <input
                            type="text"
                            className="form-control bg-light"
                            readOnly
                            value="Main Campus Finance"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
