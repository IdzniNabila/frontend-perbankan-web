import { useState, useEffect } from 'react';
import api from '../api';
import PinModal from '../components/PinModal';
import Swal from 'sweetalert2';

export default function Transfer() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [formData, setFormData] = useState({
    source_account_id: '',
    destination_account_id: '',
    amount: '',
    description: '',
  });
  const [pendingTransfer, setPendingTransfer] = useState(null);
  const [showBalance, setShowBalance] = useState(true);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await api.get('/v1/accounts');
      setAccounts(response.data?.data || []);
    } catch (error) {
      Swal.fire('Error', 'Failed to fetch accounts', 'error');
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTransferClick = async (e) => {
    e.preventDefault();

    if (
      !formData.source_account_id ||
      !formData.destination_account_id ||
      !formData.amount
    ) {
      Swal.fire('Error', 'Please fill all required fields', 'error');
      return;
    }

    if (parseFloat(formData.amount) < 10000) {
      Swal.fire(
        'Error',
        'Minimum transfer amount is Rp 10.000',
        'error'
      );
      return;
    }

    if (formData.source_account_id === formData.destination_account_id) {
      Swal.fire(
        'Error',
        'Cannot transfer to the same account',
        'error'
      );
      return;
    }

    setPendingTransfer(formData);
    setShowPinModal(true);
  };

  const handlePinSubmit = async (pin) => {
    setLoading(true);
    try {
      const response = await api.post('/v1/transfer/process', {
        source_account_id: pendingTransfer.source_account_id,
        destination_account_id: pendingTransfer.destination_account_id,
        amount: parseFloat(pendingTransfer.amount),
        pin: pin,
        description: pendingTransfer.description || 'Transfer between accounts',
      });

      setShowPinModal(false);
      Swal.fire('Success', 'Transfer successful!', 'success');
      setFormData({
        source_account_id: '',
        destination_account_id: '',
        amount: '',
        description: '',
      });
      setPendingTransfer(null);
      fetchAccounts();
    } catch (error) {
      const message = error.response?.data?.message || 'Transfer failed';
      Swal.fire('Error', message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-8">
          <div
            className="card border-0"
            style={{
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              borderRadius: '12px',
            }}
          >
            <div
              className="card-header border-0 p-4"
              style={{
                backgroundColor: '#0B132B',
                color: 'white',
                borderRadius: '12px 12px 0 0',
              }}
            >
              <h4 className="mb-0">
                <i className="bi bi-arrow-left-right me-2" />
                Transfer Dana
              </h4>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleTransferClick}>
                <div className="mb-4">
                  <label className="form-label fw-bold text-dark">
                    Rekening Sumber
                  </label>
                  <select
                    name="source_account_id"
                    value={formData.source_account_id}
                    onChange={handleInputChange}
                    className="form-select"
                    style={{ borderColor: '#ddd' }}
                    required
                  >
                    <option value="">Pilih rekening sumber...</option>
                    {accounts.map((account) => (
                      <option key={account.id} value={account.id}>
                        {account.nomor_rekening} - {account.jenis_rekening} (
                        {showBalance
                          ? formatCurrency(account.saldo)
                          : 'Rp ***'}
                        )
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold text-dark">
                    Rekening Tujuan
                  </label>
                  <select
                    name="destination_account_id"
                    value={formData.destination_account_id}
                    onChange={handleInputChange}
                    className="form-select"
                    style={{ borderColor: '#ddd' }}
                    required
                  >
                    <option value="">Pilih rekening tujuan...</option>
                    {accounts.map((account) => (
                      <option key={account.id} value={account.id}>
                        {account.nomor_rekening} - {account.jenis_rekening}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold text-dark">
                    Nominal (Rp)
                  </label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    min="10000"
                    step="1000"
                    className="form-control"
                    placeholder="Minimum Rp 10.000"
                    required
                  />
                  {formData.amount && (
                    <small className="text-muted">
                      {formatCurrency(parseFloat(formData.amount))}
                    </small>
                  )}
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold text-dark">
                    Keterangan (Opsional)
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    maxLength="255"
                    className="form-control"
                    rows="3"
                    placeholder="Masukkan catatan transaksi..."
                  />
                </div>

                <div className="d-grid gap-2">
                  <button
                    type="submit"
                    className="btn btn-lg"
                    style={{
                      backgroundColor: '#0B132B',
                      color: 'white',
                      fontWeight: 'bold',
                      padding: '12px',
                    }}
                    disabled={loading}
                  >
                    {loading ? 'Memproses...' : 'Lanjutkan Transfer'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="card border-0 mb-4"
            style={{
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              borderRadius: '12px',
              backgroundColor: '#F4F7F6',
            }}
          >
            <div className="card-body p-4">
              <h6 className="text-muted mb-3">
                <i className="bi bi-info-circle me-2" />
                Informasi Transfer
              </h6>
              <div className="alert alert-info" role="alert">
                <small>
                  Anda akan diminta memasukkan PIN 6 digit sebelum transfer
                  dieksekusi.
                </small>
              </div>
            </div>
          </div>

          <div
            className="card border-0"
            style={{
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              borderRadius: '12px',
              backgroundColor: '#F4F7F6',
            }}
          >
            <div className="card-header border-0 p-3" style={{ backgroundColor: 'transparent' }}>
              <h6 className="mb-0">Rekening Anda</h6>
            </div>
            <div className="card-body p-3">
              {accounts.length === 0 ? (
                <p className="text-muted small mb-0">Tidak ada rekening</p>
              ) : (
                accounts.map((account) => (
                  <div key={account.id} className="mb-3 pb-3 border-bottom">
                    <small className="text-muted d-block">
                      {account.nomor_rekening}
                    </small>
                    <h6 className="mb-0 text-dark fw-bold">
                      {showBalance
                        ? formatCurrency(account.saldo)
                        : 'Rp ***'}
                    </h6>
                    <small className="text-muted">
                      {account.jenis_rekening}
                    </small>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <PinModal
        isOpen={showPinModal}
        onClose={() => setShowPinModal(false)}
        onSubmit={handlePinSubmit}
        isLoading={loading}
      />
    </div>
  );
}