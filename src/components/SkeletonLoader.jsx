import 'bootstrap/dist/css/bootstrap.min.css';

export const SkeletonLoader = ({ count = 3, type = 'transaction' }) => {
  const skeletons = Array.from({ length: count }, (_, i) => i);

  if (type === 'transaction') {
    return (
      <div>
        {skeletons.map((i) => (
          <div key={i} className="card mb-3" style={{ borderColor: '#e0e0e0' }}>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div style={{ flex: 1 }}>
                  <div
                    className="placeholder-glow"
                    style={{ marginBottom: '8px' }}
                  >
                    <span
                      className="placeholder"
                      style={{
                        width: '40%',
                        height: '20px',
                        backgroundColor: '#e0e0e0',
                        borderRadius: '4px',
                      }}
                    />
                  </div>
                  <div className="placeholder-glow">
                    <span
                      className="placeholder"
                      style={{
                        width: '60%',
                        height: '16px',
                        backgroundColor: '#f0f0f0',
                        borderRadius: '4px',
                      }}
                    />
                  </div>
                </div>
                <div
                  className="placeholder-glow"
                  style={{ marginLeft: '16px' }}
                >
                  <span
                    className="placeholder"
                    style={{
                      width: '80px',
                      height: '20px',
                      backgroundColor: '#e0e0e0',
                      borderRadius: '4px',
                    }}
                  />
                </div>
              </div>
              <div className="placeholder-glow">
                <span
                  className="placeholder"
                  style={{
                    width: '100%',
                    height: '14px',
                    backgroundColor: '#f0f0f0',
                    borderRadius: '4px',
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'account') {
    return (
      <div>
        {skeletons.map((i) => (
          <div key={i} className="card mb-3" style={{ borderColor: '#e0e0e0' }}>
            <div className="card-body">
              <div className="d-flex justify-content-between mb-3">
                <div style={{ flex: 1 }}>
                  <div className="placeholder-glow mb-2">
                    <span
                      className="placeholder"
                      style={{
                        width: '50%',
                        height: '18px',
                        backgroundColor: '#e0e0e0',
                        borderRadius: '4px',
                      }}
                    />
                  </div>
                  <div className="placeholder-glow">
                    <span
                      className="placeholder"
                      style={{
                        width: '70%',
                        height: '16px',
                        backgroundColor: '#f0f0f0',
                        borderRadius: '4px',
                      }}
                    />
                  </div>
                </div>
                <div className="placeholder-glow">
                  <span
                    className="placeholder"
                    style={{
                      width: '100px',
                      height: '24px',
                      backgroundColor: '#e0e0e0',
                      borderRadius: '4px',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'dashboard') {
    return (
      <div className="row">
        {skeletons.map((i) => (
          <div key={i} className="col-md-6 mb-4">
            <div
              className="card"
              style={{
                borderColor: '#e0e0e0',
                borderRadius: '8px',
                overflow: 'hidden',
              }}
            >
              <div className="card-body p-4">
                <div className="placeholder-glow mb-3">
                  <span
                    className="placeholder"
                    style={{
                      width: '40%',
                      height: '16px',
                      backgroundColor: '#f0f0f0',
                      borderRadius: '4px',
                    }}
                  />
                </div>
                <div className="placeholder-glow mb-3">
                  <span
                    className="placeholder"
                    style={{
                      width: '70%',
                      height: '28px',
                      backgroundColor: '#e0e0e0',
                      borderRadius: '4px',
                    }}
                  />
                </div>
                <div className="placeholder-glow">
                  <span
                    className="placeholder"
                    style={{
                      width: '50%',
                      height: '14px',
                      backgroundColor: '#f0f0f0',
                      borderRadius: '4px',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
};

export default SkeletonLoader;
