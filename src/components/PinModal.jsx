import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export const PinModal = ({ isOpen, onClose, onSubmit, isLoading = false }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handlePinChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setPin(value);
    setError('');
  };

  const handleSubmit = () => {
    if (pin.length !== 6) {
      setError('PIN must be exactly 6 digits');
      return;
    }
    onSubmit(pin);
    setPin('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const handleNumberClick = (num) => {
    if (pin.length < 6) {
      setPin(pin + num);
    }
  };

  const handleBackspace = () => {
    setPin(pin.slice(0, -1));
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal d-block"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        className="modal-dialog"
        style={{
          maxWidth: '400px',
          width: '100%',
        }}
      >
        <div className="modal-content border-0" style={{ borderRadius: '12px' }}>
          <div
            className="modal-header border-0"
            style={{
              backgroundColor: '#0B132B',
              color: 'white',
              borderRadius: '12px 12px 0 0',
            }}
          >
            <h5 className="modal-title">Konfirmasi Transfer</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
              disabled={isLoading}
            />
          </div>

          <div className="modal-body p-4">
            <p className="text-center text-muted mb-4">
              Masukkan PIN 6 digit untuk mengonfirmasi transfer
            </p>

            <div className="mb-4">
              <div
                className="form-control text-center"
                style={{
                  fontSize: '36px',
                  letterSpacing: '12px',
                  height: '60px',
                  lineHeight: '48px',
                  fontWeight: 'bold',
                  color: '#0B132B',
                  backgroundColor: '#f8f9fa',
                }}
              >
                {'●'.repeat(pin.length)}
              </div>
            </div>

            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            <div className="mb-4">
              <div className="row g-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <div key={num} className="col-4">
                    <button
                      className="btn btn-outline-secondary w-100"
                      style={{
                        padding: '12px',
                        fontSize: '18px',
                        fontWeight: 'bold',
                      }}
                      onClick={() => handleNumberClick(num)}
                      disabled={isLoading || pin.length >= 6}
                    >
                      {num}
                    </button>
                  </div>
                ))}
                <div className="col-4">
                  <button
                    className="btn btn-outline-secondary w-100"
                    style={{
                      padding: '12px',
                      fontSize: '18px',
                      fontWeight: 'bold',
                    }}
                    onClick={() => handleNumberClick(0)}
                    disabled={isLoading || pin.length >= 6}
                  >
                    0
                  </button>
                </div>
                <div className="col-8">
                  <button
                    className="btn btn-outline-danger w-100"
                    style={{
                      padding: '12px',
                      fontSize: '18px',
                      fontWeight: 'bold',
                    }}
                    onClick={handleBackspace}
                    disabled={isLoading}
                  >
                    ← Backspace
                  </button>
                </div>
              </div>
            </div>

            <div className="d-grid gap-2">
              <button
                className="btn"
                style={{
                  backgroundColor: '#0B132B',
                  color: 'white',
                  fontWeight: 'bold',
                  padding: '12px',
                }}
                onClick={handleSubmit}
                disabled={isLoading || pin.length !== 6}
              >
                {isLoading ? 'Memproses...' : 'Konfirmasi Transfer'}
              </button>
              <button
                className="btn btn-outline-secondary"
                onClick={onClose}
                disabled={isLoading}
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PinModal;
