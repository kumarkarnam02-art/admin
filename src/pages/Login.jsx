import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loginType, setLoginType] = useState('admin');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Static login - in real app, validate with backend
    if (formData.email && formData.password) {
      // Simulate API call delay
      setTimeout(() => {
        localStorage.setItem('userType', loginType);
        localStorage.setItem('isLoggedIn', 'true');
        if (rememberMe) {
          localStorage.setItem('rememberedEmail', formData.email);
        }
        navigate('/admin');
        setLoading(false);
      }, 1000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleForgotPassword = () => {
    alert('Password reset instructions will be sent to your email.');
  };

  const loginTypes = [
    { id: 'admin', name: 'Admin', icon: '👨‍💼', description: 'Full system access' },
    { id: 'operator', name: 'Operator', icon: '👨‍💻', description: 'Booking & monitoring' },
    { id: 'driver', name: 'Driver', icon: '👨‍✈️', description: 'Trip management' },
    { id: 'viewer', name: 'Viewer', icon: '👁️', description: 'Read-only access' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
          padding: '40px 30px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{
            fontSize: '48px',
            marginBottom: '15px'
          }}>🚌</div>
          <h1 style={{
            margin: '0',
            fontSize: '28px',
            fontWeight: '700',
            letterSpacing: '0.5px'
          }}>Bus Management System</h1>
          <p style={{
            margin: '10px 0 0 0',
            opacity: '0.9',
            fontSize: '15px'
          }}>Smart Transportation Solutions</p>
        </div>

        {/* Login Type Selector */}
        <div style={{
          padding: '20px 30px',
          borderBottom: '1px solid #e5e7eb'
        }}>
          <p style={{
            margin: '0 0 15px 0',
            color: '#374151',
            fontSize: '14px',
            fontWeight: '600'
          }}>Select Login Type</p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '10px'
          }}>
            {loginTypes.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setLoginType(type.id)}
                style={{
                  padding: '12px',
                  border: loginType === type.id ? '2px solid #3b82f6' : '1px solid #d1d5db',
                  borderRadius: '10px',
                  background: loginType === type.id ? '#eff6ff' : 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'center'
                }}
              >
                <div style={{
                  fontSize: '20px',
                  marginBottom: '5px'
                }}>{type.icon}</div>
                <div style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '3px'
                }}>{type.name}</div>
                <div style={{
                  fontSize: '11px',
                  color: '#6b7280'
                }}>{type.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Login Form */}
        <div style={{ padding: '30px' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#374151',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  style={{
                    width: '100%',
                    padding: '14px 14px 14px 45px',
                    border: '1px solid #d1d5db',
                    borderRadius: '10px',
                    fontSize: '15px',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                />
                <div style={{
                  position: 'absolute',
                  left: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#9ca3af',
                  fontSize: '18px'
                }}>📧</div>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px'
              }}>
                <label style={{
                  color: '#374151',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#3b82f6',
                    fontSize: '13px',
                    cursor: 'pointer',
                    padding: '0',
                    fontWeight: '500'
                  }}
                >
                  Forgot Password?
                </button>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  style={{
                    width: '100%',
                    padding: '14px 14px 14px 45px',
                    border: '1px solid #d1d5db',
                    borderRadius: '10px',
                    fontSize: '15px',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                />
                <div style={{
                  position: 'absolute',
                  left: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#9ca3af',
                  fontSize: '18px'
                }}>🔒</div>
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '25px'
            }}>
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{
                  marginRight: '10px',
                  width: '18px',
                  height: '18px',
                  accentColor: '#3b82f6'
                }}
              />
              <label htmlFor="remember" style={{
                color: '#374151',
                fontSize: '14px',
                cursor: 'pointer'
              }}>
                Remember me
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '16px',
                background: loading ? '#9ca3af' : 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }
              }}
            >
              {loading ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid white',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  Logging in...
                </>
              ) : (
                <>
                  <span>🚀</span>
                  Login to {loginTypes.find(t => t.id === loginType)?.name} Dashboard
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div style={{
            marginTop: '25px',
            padding: '20px',
            background: '#f9fafb',
            borderRadius: '10px',
            border: '1px dashed #d1d5db'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '10px',
              color: '#374151',
              fontWeight: '600',
              fontSize: '14px'
            }}>
              <span style={{ marginRight: '8px' }}>ℹ️</span>
              Demo Credentials
            </div>
            <div style={{
              fontSize: '13px',
              color: '#6b7280',
              lineHeight: '1.6'
            }}>
              <p style={{ margin: '5px 0' }}><strong>Email:</strong> admin@example.com</p>
              <p style={{ margin: '5px 0' }}><strong>Password:</strong> Any value works</p>
              <p style={{ margin: '10px 0 0 0', fontSize: '12px', fontStyle: 'italic' }}>
                Try different login types for role-based access
              </p>
            </div>
          </div>

          {/* Footer */}
          <div style={{
            marginTop: '25px',
            textAlign: 'center',
            fontSize: '12px',
            color: '#9ca3af',
            borderTop: '1px solid #e5e7eb',
            paddingTop: '20px'
          }}>
            <p style={{ margin: '0 0 5px 0' }}>
              © 2024 Bus Management System. All rights reserved.
            </p>
            <p style={{ margin: '0' }}>
              Version 2.1.0 • Contact: support@bms.com
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        input:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        
        @media (max-width: 480px) {
          .login-box {
            margin: 10px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;