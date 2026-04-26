import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await authApi.login(formData);
      localStorage.setItem('user', JSON.stringify(response.data));
      window.location.href = '/dashboard'; // Force reload to update App state
    } catch (err) {
      if (!err.response) {
        setError('Server is unreachable. Please make sure the backend is running.');
      } else {
        setError(err.response.data || 'Login failed');
      }
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div className="card" style={{ width: '400px' }}>
        <h2 className="logo" style={{ textAlign: 'center', marginBottom: '2rem' }}>CSMS LOGIN</h2>
        {error && <p style={{ color: 'var(--error)', textAlign: 'center' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              required 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              required 
              onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1rem', size: '0.9rem' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--accent-color)' }}>Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
