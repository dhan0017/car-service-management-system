import React, { useState, useEffect } from 'react';
import { userApi, serviceApi } from '../api';

const SERVICE_TYPES = [
  { name: 'General Service', price: 5000 },
  { name: 'Oil Change', price: 2500 },
  { name: 'Wheel Alignment', price: 1200 },
  { name: 'Brake Repair', price: 3500 },
  { name: 'Car Wash', price: 500 },
];

const UserDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [cars, setCars] = useState([]);
  const [requests, setRequests] = useState([]);
  const [newCar, setNewCar] = useState({ carModel: '', carBrand: '', carNumber: '' });
  const [newRequest, setNewRequest] = useState({ carId: '', serviceType: '', amount: 0 });
  const [msg, setMsg] = useState('');
  const [thankYouInputs, setThankYouInputs] = useState({});
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showBillModal, setShowBillModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('CARD'); // CARD, UPI, MANUAL

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      console.log('Fetching data for user:', user.id);
      const [carsRes, reqsRes] = await Promise.all([
        userApi.getCars(user.id),
        serviceApi.getUserRequests(user.id)
      ]);
      console.log('Cars fetched:', carsRes.data);
      setCars(carsRes.data);
      setRequests(reqsRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
      setMsg('Error loading dashboard data');
    }
  };

  const handleAddCar = async (e) => {
    e.preventDefault();
    try {
      await userApi.addCar(user.id, newCar);
      setMsg('Car added successfully!');
      setNewCar({ carModel: '', carBrand: '', carNumber: '' });
      fetchData();
    } catch (err) {
      setMsg('Error adding car');
    }
  };

  const handleRequestService = async (e) => {
    e.preventDefault();
    try {
      const selectedService = SERVICE_TYPES.find(s => s.name === newRequest.serviceType);
      const amount = selectedService ? selectedService.price : 0;
      await serviceApi.createRequest({ userId: user.id, ...newRequest, amount });
      setMsg('Service request submitted!');
      setNewRequest({ carId: '', serviceType: '', amount: 0 });
      fetchData();
    } catch (err) {
      setMsg('Error submitting request');
    }
  };

  const handlePayment = async (requestId) => {
    setIsProcessing(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      await serviceApi.updatePaymentStatus(requestId, 'PAID');
      setMsg('Payment successful! Your car is ready.');
      setShowPaymentModal(false);
      fetchData();
    } catch (err) {
      setMsg('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendThankYou = async (requestId) => {
    try {
      const message = thankYouInputs[requestId] || 'Thank you for the excellent service!';
      await serviceApi.sendThankYou(requestId, message);
      setMsg('Thank you message sent to admin!');
      setThankYouInputs({ ...thankYouInputs, [requestId]: '' });
      fetchData();
    } catch (err) {
      setMsg('Error sending thank you message');
    }
  };


  const handleArchive = async (requestId) => {
    try {
      await serviceApi.archiveRequest(requestId);
      setMsg('Service request accepted and closed.');
      fetchData();
    } catch (err) {
      setMsg('Error closing request');
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div>
      <nav className="navbar">
        <div className="logo">CSMS CUSTOMER</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span>Welcome, {user.name}</span>
          <button onClick={logout} className="btn" style={{ background: 'transparent', color: 'var(--error)', border: '1px solid var(--error)' }}>Logout</button>
        </div>
      </nav>

      <div className="container">
        {msg && <div style={{ background: 'rgba(0, 212, 255, 0.1)', color: 'var(--accent-color)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>{msg}</div>}
        
        <div className="dashboard-grid">
          {/* Add Car Section */}
          <div className="card">
            <h3>Add New Vehicle</h3>
            <form onSubmit={handleAddCar}>
              <div className="form-group">
                <label>Car Brand</label>
                <input value={newCar.carBrand} required onChange={(e) => setNewCar({ ...newCar, carBrand: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Car Model</label>
                <input value={newCar.carModel} required onChange={(e) => setNewCar({ ...newCar, carModel: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Car Number</label>
                <input value={newCar.carNumber} required onChange={(e) => setNewCar({ ...newCar, carNumber: e.target.value })} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Car</button>
            </form>
          </div>

          {/* Service Request Section */}
          <div className="card">
            <h3>Request Service</h3>
            <form onSubmit={handleRequestService}>
              <div className="form-group">
                <label>Select Car</label>
                <select 
                  value={newRequest.carId} 
                  required 
                  onChange={(e) => setNewRequest({ ...newRequest, carId: e.target.value })}
                  style={{ border: cars.length === 0 ? '1px solid var(--error)' : '1px solid rgba(255,255,255,0.1)' }}
                >
                  <option value="">{cars.length === 0 ? '-- No Cars Registered --' : '-- Choose Vehicle --'}</option>
                  {cars.map(car => (
                    <option key={car.id} value={car.id} style={{ background: '#1e1e1e', color: 'white' }}>
                      {car.carBrand} {car.carModel} ({car.carNumber})
                    </option>
                  ))}
                </select>
                {cars.length === 0 && <small style={{ color: 'var(--error)', marginTop: '0.5rem', display: 'block' }}>Please add a car first below.</small>}
              </div>
              <div className="form-group">
                <label>Service Type</label>
                <select value={newRequest.serviceType} required onChange={(e) => setNewRequest({ ...newRequest, serviceType: e.target.value })}>
                  <option value="">-- Choose Service --</option>
                  {SERVICE_TYPES.map(s => (
                    <option key={s.name} value={s.name} style={{ background: '#1e1e1e' }}>
                      {s.name} - ₹{s.price.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Request</button>
            </form>
          </div>
        </div>

        {/* Status Table */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3>My Service Requests</h3>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Car</th>
                <th>Service Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {requests
                .filter(req => !req.archived)
                .map(req => (
                <tr key={req.id}>
                  <td>{req.requestDate}</td>
                  <td>{req.car.carBrand} {req.car.carModel}</td>
                  <td>{req.serviceType}</td>
                  <td>₹{req.amount ? req.amount.toLocaleString() : '0'}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <span className={`status-badge status-${req.status.toLowerCase().replace('_', '')}`}>
                        {req.status}
                      </span>
                      
                      {(req.status === 'COMPLETED' || req.status === 'CANCELLED') && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                          {req.status === 'COMPLETED' && (
                            <>
                              
                              {!req.thankYouMessage ? (
                                <div style={{ display: 'flex', gap: '0.3rem' }}>
                                  <input 
                                    type="text" 
                                    placeholder="Say thanks..." 
                                    value={thankYouInputs[req.id] || ''}
                                    onChange={(e) => setThankYouInputs({ ...thankYouInputs, [req.id]: e.target.value })}
                                    style={{ padding: '0.3rem', fontSize: '0.8rem', flex: 1 }}
                                  />
                                  <button 
                                    onClick={() => handleSendThankYou(req.id)} 
                                    className="btn btn-primary" 
                                    style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}
                                  >
                                    Send
                                  </button>
                                </div>
                              ) : (
                                <span style={{ fontStyle: 'italic', fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>
                                  " {req.thankYouMessage} "
                                </span>
                              )}
                            </>
                          )}
                          
                          <button 
                            onClick={() => handleArchive(req.id)} 
                            className="btn" 
                            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', border: '1px solid var(--accent-color)', color: 'var(--accent-color)', background: 'transparent' }}
                          >
                            {req.status === 'COMPLETED' ? 'Accept & Close' : 'Dismiss'}
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    {req.status === 'COMPLETED' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {req.paymentStatus !== 'PAID' ? (
                          <button 
                            onClick={() => { setSelectedRequest(req); setShowPaymentModal(true); }}
                            className="btn btn-primary"
                            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', background: 'linear-gradient(135deg, #FFD700, #FFA500)', color: '#000', fontWeight: 'bold' }}
                          >
                            Pay Now
                          </button>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                            <span style={{ color: '#4CAF50', fontSize: '0.8rem', fontWeight: 'bold' }}>✓ PAID</span>
                            <button 
                              onClick={() => { setSelectedRequest(req); setShowBillModal(true); }}
                              className="btn"
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', border: '1px solid #4CAF50', color: '#4CAF50', background: 'transparent' }}
                            >
                              View Bill
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {requests.filter(req => !req.archived).length === 0 && <tr><td colSpan="6" style={{ textAlign: 'center' }}>No active requests found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedRequest && (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, backdropFilter: 'blur(5px)' }}>
          <div className="card" style={{ width: '400px', padding: '2rem', background: 'rgba(30, 30, 30, 0.9)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '1.5rem', background: 'linear-gradient(135deg, #FFD700, #FFA500)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Secure Payment</h2>
            
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
              {['CARD', 'UPI', 'MANUAL'].map(mode => (
                <button 
                  key={mode}
                  onClick={() => setPaymentMethod(mode)}
                  style={{ 
                    padding: '0.5rem 1rem', 
                    borderRadius: '20px', 
                    border: '1px solid ' + (paymentMethod === mode ? 'var(--accent-color)' : 'rgba(255,255,255,0.2)'),
                    background: paymentMethod === mode ? 'rgba(0, 212, 255, 0.1)' : 'transparent',
                    color: paymentMethod === mode ? 'var(--accent-color)' : 'rgba(255,255,255,0.5)',
                    cursor: 'pointer',
                    fontSize: '0.8rem'
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>

            <div style={{ marginBottom: '1.5rem', textAlign: 'left', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <p style={{ margin: '0.5rem 0' }}><strong>Service:</strong> {selectedRequest.serviceType}</p>
              <p style={{ margin: '0.5rem 0' }}><strong>Amount:</strong> ₹{selectedRequest.amount?.toLocaleString()}</p>
            </div>

            {paymentMethod === 'CARD' && (
              <>
                <div className="form-group" style={{ textAlign: 'left' }}>
                  <label>Card Number</label>
                  <input type="text" placeholder="**** **** **** 1234" disabled style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)' }} />
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div className="form-group" style={{ flex: 1, textAlign: 'left' }}>
                    <label>Expiry</label>
                    <input type="text" placeholder="MM/YY" disabled style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)' }} />
                  </div>
                  <div className="form-group" style={{ flex: 1, textAlign: 'left' }}>
                    <label>CVV</label>
                    <input type="text" placeholder="***" disabled style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)' }} />
                  </div>
                </div>
              </>
            )}

            {paymentMethod === 'UPI' && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div className="form-group" style={{ textAlign: 'left' }}>
                  <label>UPI ID</label>
                  <input type="text" placeholder="user@upi" disabled style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)' }} />
                </div>
                <div style={{ padding: '1rem', background: '#fff', borderRadius: '8px', width: '120px', height: '120px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '100px', height: '100px', background: 'repeating-linear-gradient(45deg, #000, #000 10px, #fff 10px, #fff 20px)', opacity: 0.8 }}></div>
                </div>
                <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.5rem' }}>Scan QR to pay securely</p>
              </div>
            )}

            {paymentMethod === 'MANUAL' && (
              <div style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '8px' }}>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>
                  Please pay at the service counter. 
                  <br/><br/>
                  Our representative will verify your payment and update the status.
                </p>
              </div>
            )}

            <button 
              onClick={() => handlePayment(selectedRequest.id)} 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '1rem', background: 'linear-gradient(135deg, #FFD700, #FFA500)', color: '#000', fontWeight: 'bold', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : paymentMethod === 'MANUAL' ? 'Confirm Manual Payment' : `Pay ₹${selectedRequest.amount?.toLocaleString()}`}
            </button>
            <button 
              onClick={() => setShowPaymentModal(false)} 
              style={{ marginTop: '1rem', background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Bill Modal */}
      {showBillModal && selectedRequest && (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, backdropFilter: 'blur(5px)' }}>
          <div className="card" style={{ width: '500px', padding: '0', overflow: 'hidden', background: '#fff', color: '#333', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
            <div style={{ padding: '2rem', background: '#1a1a1a', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ margin: 0, color: 'var(--accent-color)' }}>INVOICE</h2>
                <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.7 }}>CSMS #INV-{selectedRequest.id}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: 0, fontWeight: 'bold' }}>Car Service Management</p>
                <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.7 }}>Elite Automotive Care</p>
              </div>
            </div>
            <div style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem 0', color: '#666' }}>BILLED TO:</h4>
                  <p style={{ margin: 0, fontWeight: 'bold' }}>{user.name}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>{user.phone}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>{user.email}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', color: '#666' }}>VEHICLE:</h4>
                  <p style={{ margin: 0, fontWeight: 'bold' }}>{selectedRequest.car.carBrand} {selectedRequest.car.carModel}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>Reg: {selectedRequest.car.carNumber}</p>
                </div>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #eee' }}>
                    <th style={{ textAlign: 'left', padding: '0.5rem 0', color: '#666' }}>Description</th>
                    <th style={{ textAlign: 'right', padding: '0.5rem 0', color: '#666' }}>Date</th>
                    <th style={{ textAlign: 'right', padding: '0.5rem 0', color: '#666' }}>Price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '1rem 0', fontWeight: '500' }}>{selectedRequest.serviceType}</td>
                    <td style={{ padding: '1rem 0', textAlign: 'right' }}>{selectedRequest.requestDate}</td>
                    <td style={{ padding: '1rem 0', textAlign: 'right' }}>₹{selectedRequest.amount?.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ width: '200px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>Subtotal</span>
                    <span>₹{selectedRequest.amount?.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: '#666' }}>
                    <span>GST (0%)</span>
                    <span>₹0</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '2px solid #333', fontWeight: 'bold', fontSize: '1.2rem' }}>
                    <span>Total</span>
                    <span>₹{selectedRequest.amount?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: '2rem', textAlign: 'center', color: '#4CAF50', fontWeight: 'bold', fontSize: '1.1rem' }}>
                PAYMENT STATUS: {selectedRequest.paymentStatus}
                <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem', fontWeight: 'normal' }}>
                  Method: {paymentMethod}
                </div>
              </div>
            </div>
            <div style={{ padding: '1rem 2rem', background: '#f9f9f9', display: 'flex', justifyContent: 'space-between' }}>
              <button onClick={() => window.print()} className="btn" style={{ background: '#333', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>Print PDF</button>
              <button onClick={() => setShowBillModal(false)} className="btn" style={{ background: 'transparent', border: '1px solid #ccc', color: '#666', padding: '0.5rem 1rem', borderRadius: '4px' }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
