import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [phone, setPhone] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock login for demo
    login({ 
      phone, 
      name: 'Demo User',
      _id: 'user123'
    });
    navigate('/profile');
  };

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <div style={{ maxWidth: '400px', margin: '0 auto', background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Login to Buyzzit</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              style={{ width: '100%', padding: '12px', border: '2px solid #e4e4e4', borderRadius: '4px' }}
              required
            />
          </div>
          <button 
            type="submit" 
            style={{ 
              width: '100%', 
              padding: '12px', 
              background: '#002f34', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '600'
            }}
          >
            Send OTP
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '20px', color: '#7d7d7d' }}>
          Demo: Click "Send OTP" to login automatically
        </p>
      </div>
    </div>
  );
};

export default Login;