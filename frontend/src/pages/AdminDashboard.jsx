import React, { useState, useEffect } from 'react';
import { serviceApi } from '../api';

const AdminDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [requests, setRequests] = useState([]);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await serviceApi.getAllRequests();
      setRequests(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusUpdate = async (requestId, newStatus) => {
    try {
      await serviceApi.updateStatus(requestId, newStatus);
      setMsg(`Request #${requestId} updated to ${newStatus}`);
      fetchRequests();
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setMsg('Error updating status');
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div>
      <nav className="navbar">
        <div className="logo">CSMS ADMIN PANEL</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span>Admin: {user.name}</span>
          <button onClick={logout} className="btn" style={{ background: 'transparent', color: 'var(--error)', border: '1px solid var(--error)' }}>Logout</button>
        </div>
      </nav>

      <div className="container">
        {msg && <div style={{ background: 'rgba(0, 212, 255, 0.1)', color: 'var(--accent-color)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>{msg}</div>}
        
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem' }}>All Service Requests</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Service Type</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Customer Feedback</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req.id}>
                  <td>#{req.id}</td>
                  <td>{req.user.name} ({req.user.phone})</td>
                  <td>{req.car.carBrand} {req.car.carModel} <br/><small>{req.car.carNumber}</small></td>
                  <td>{req.serviceType}</td>
                  <td>₹{req.amount ? req.amount.toLocaleString() : '0'}</td>
                  <td>{req.requestDate}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <span className={`status-badge status-${req.status.toLowerCase().replace('_', '')}`}>
                        {req.status}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span style={{ 
                      color: req.paymentStatus === 'PAID' ? '#4CAF50' : '#FFC107', 
                      fontWeight: 'bold',
                      fontSize: '0.85rem'
                    }}>
                      {req.paymentStatus}
                    </span>
                  </td>
                  <td>
                    {req.thankYouMessage ? (
                      <div style={{ maxWidth: '150px', fontStyle: 'italic', fontSize: '0.85rem' }}>
                        "{req.thankYouMessage}"
                      </div>
                    ) : (
                      <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>No feedback yet</span>
                    )}
                  </td>
                  <td>
                    <select 
                      style={{ padding: '0.4rem', border: 'none', background: '#333' }}
                      value={req.status}
                      onChange={(e) => handleStatusUpdate(req.id, e.target.value)}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="IN_PROGRESS">IN PROGRESS</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))}
              {requests.length === 0 && <tr><td colSpan="7" style={{ textAlign: 'center' }}>No service requests found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
