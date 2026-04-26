import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div className="logo">Elite Car Care</div>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link to="/login" className="btn" style={{ background: 'transparent', color: 'white' }}>Login</Link>
            <Link to="/register" className="btn btn-primary">Join Elite</Link>
          </div>
        </div>
      </nav>

      <section className="hero-wrapper">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content animate-up">
              <span style={{ color: 'var(--lp-accent)', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '1rem', display: 'block' }}>
                Next-Gen Car Management
              </span>
              <h1>Elevate Your <br/><span className="logo">Driving Experience</span></h1>
              <p>Experience the future of vehicle maintenance. Elite Car Care provides precision tracking, expert diagnostics, and a seamless service journey for discerning owners.</p>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <Link to="/register" className="btn btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
                  Get Started <span>&rarr;</span>
                </Link>
                <Link to="/login" className="btn" style={{ border: '1px solid var(--lp-glass-border)', padding: '1.2rem 3rem', background: 'var(--lp-glass-bg)' }}>
                  View Dashboard
                </Link>
              </div>
            </div>
            <div className="hero-image-container animate-up" style={{ animationDelay: '0.2s' }}>
              <img src="/images/hero.png" alt="Luxury Car" />
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <section className="stats-bar animate-up" style={{ animationDelay: '0.4s' }}>
          <div className="stat-item">
            <h2>15k+</h2>
            <p>Cars Managed</p>
          </div>
          <div className="stat-item">
            <h2>99%</h2>
            <p>Customer Satisfaction</p>
          </div>
          <div className="stat-item">
            <h2>24/7</h2>
            <p>Expert Support</p>
          </div>
          <div className="stat-item">
            <h2>5.0</h2>
            <p>Average Rating</p>
          </div>
        </section>

        <section className="trust-section">
          <div className="trust-image animate-up" style={{ animationDelay: '0.2s' }}>
            <img src="/images/technician.png" alt="Certified Technicians" />
          </div>
          <div className="trust-content animate-up" style={{ animationDelay: '0.4s' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Built on <span className="logo">Trust & Expertise</span></h2>
            <p style={{ color: 'var(--lp-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
              Our network of certified technicians uses state-of-the-art diagnostic tools to ensure your vehicle receives the care it deserves. From routine maintenance to complex repairs, we handle it all with elite precision.
            </p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {['Certified Master Technicians', 'Genuine OEM Parts', 'Transparent Pricing', 'Digital Service History'].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', color: 'white', fontWeight: '600' }}>
                  <span style={{ color: '#10b981', fontSize: '1.2rem' }}>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section style={{ textAlign: 'center', margin: '8rem 0' }}>
          <h2 className="animate-up" style={{ fontSize: '3rem', marginBottom: '4rem' }}>Premium Features</h2>
          <div className="features-grid">
            <div className="feature-card animate-up" style={{ animationDelay: '0.1s' }}>
              <span style={{ fontSize: '3rem', marginBottom: '1.5rem', display: 'block' }}>⚡</span>
              <h3>Instant Booking</h3>
              <p style={{ color: 'var(--lp-muted)' }}>Schedule your next service in under 60 seconds with our optimized interface.</p>
            </div>
            <div className="feature-card animate-up" style={{ animationDelay: '0.2s' }}>
              <span style={{ fontSize: '3rem', marginBottom: '1.5rem', display: 'block' }}>🛡️</span>
              <h3>Elite Protection</h3>
              <p style={{ color: 'var(--lp-muted)' }}>Comprehensive diagnostics and preventative care to keep your vehicle in peak condition.</p>
            </div>
            <div className="feature-card animate-up" style={{ animationDelay: '0.3s' }}>
              <span style={{ fontSize: '3rem', marginBottom: '1.5rem', display: 'block' }}>📈</span>
              <h3>Live Tracking</h3>
              <p style={{ color: 'var(--lp-muted)' }}>Real-time updates on your service progress, from intake to final inspection.</p>
            </div>
          </div>
        </section>

        <footer style={{ marginTop: '8rem', padding: '4rem 0', borderTop: '1px solid var(--lp-glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
          <div className="logo">Elite Car Care</div>
          <div style={{ color: 'var(--lp-muted)' }}>&copy; 2026 Elite Car Care. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <Link to="#" style={{ color: 'var(--lp-muted)', textDecoration: 'none' }}>Privacy Policy</Link>
            <Link to="#" style={{ color: 'var(--lp-muted)', textDecoration: 'none' }}>Terms of Service</Link>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Landing;
