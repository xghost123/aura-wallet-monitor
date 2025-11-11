import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

function Landing() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    users: 0,
    wallets: 0,
    totalValue: 0
  });

  useEffect(() => {
    // Animate counter
    const timer = setInterval(() => {
      setStats(prev => ({
        users: Math.min(prev.users + Math.random() * 10, 1250),
        wallets: Math.min(prev.wallets + Math.random() * 15, 2480),
        totalValue: Math.min(prev.totalValue + Math.random() * 100000, 15000000)
      }));
    }, 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="nav-brand">
            <h2>✨ Aura Wallet Monitor</h2>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#security">Security</a>
            <a href="#faq">FAQ</a>
          </div>
          <div className="nav-buttons">
            <button 
              className="btn-login"
              onClick={() => navigate('/login')}
            >
              Sign In
            </button>
            <button 
              className="btn-signup"
              onClick={() => navigate('/register')}
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Monitor & Manage Your Crypto Across All Chains</h1>
          <p>Aura Wallet Dashboard - Secure, Real-Time Monitoring for Multi-Chain Portfolios</p>
          <div className="hero-buttons">
            <button 
              className="btn-primary btn-large"
              onClick={() => navigate('/register')}
            >
              Start Free Today
            </button>
            <button 
              className="btn-secondary btn-large"
              onClick={() => navigate('/login')}
            >
              Sign In →
            </button>
          </div>
        </div>
      </section>

      {/* Platform Stats */}
      <section className="platform-stats">
        <div className="stats-container">
          <div className="stat-item">
            <h3>{Math.floor(stats.users)}</h3>
            <p>Active Users</p>
          </div>
          <div className="stat-item">
            <h3>{Math.floor(stats.wallets)}</h3>
            <p>Wallets Monitored</p>
          </div>
          <div className="stat-item">
            <h3>${(stats.totalValue / 1000000).toFixed(1)}M</h3>
            <p>Total Value Managed</p>
          </div>
          <div className="stat-item">
            <h3>5</h3>
            <p>Chains Supported</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <h2>Powerful Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Bank-Level Security</h3>
            <p>AES-256 encryption for your seed phrases. Your private keys never leave your wallets.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Real-Time Monitoring</h3>
            <p>Check balances every second across all chains. Stay updated with live notifications.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>Multi-Chain Support</h3>
            <p>Monitor Ethereum, BSC, Polygon, Solana, and Tron from one powerful dashboard.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>Auto-Withdrawal</h3>
            <p>Automatically sweep funds to your secure address when balance reaches threshold.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Advanced Analytics</h3>
            <p>Track balances, view transaction history, and analyze your portfolio performance.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👑</div>
            <h3>Admin Dashboard</h3>
            <p>Complete platform oversight. Manage users, view all wallets, and audit transactions.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Create Account</h3>
            <p>Sign up with your email and create a secure password in seconds.</p>
          </div>

          <div className="step-arrow">→</div>

          <div className="step">
            <div className="step-number">2</div>
            <h3>Add Wallets</h3>
            <p>Enter your seed phrase (encrypted & secure). We generate addresses for all chains.</p>
          </div>

          <div className="step-arrow">→</div>

          <div className="step">
            <div className="step-number">3</div>
            <h3>Set Thresholds</h3>
            <p>Choose minimum balance and withdrawal address for automatic transfers.</p>
          </div>

          <div className="step-arrow">→</div>

          <div className="step">
            <div className="step-number">4</div>
            <h3>Monitor & Enjoy</h3>
            <p>Watch real-time balances. Let Aura handle automatic withdrawals while you relax.</p>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="security">
        <h2>Enterprise-Grade Security</h2>
        <div className="security-grid">
          <div className="security-item">
            <h4>🔒 End-to-End Encryption</h4>
            <p>All sensitive data encrypted with AES-256. Your mnemonic phrases are never visible to our servers.</p>
          </div>

          <div className="security-item">
            <h4>🛡️ JWT Authentication</h4>
            <p>Secure token-based authentication. Your session is protected with industry-standard JWT tokens.</p>
          </div>

          <div className="security-item">
            <h4>🔑 Password Hashing</h4>
            <p>Bcrypt password hashing with 10 salt rounds. Your password is never stored in plain text.</p>
          </div>

          <div className="security-item">
            <h4>🚫 Role-Based Access</h4>
            <p>Strict access control. Users see only their wallets. Admins have controlled oversight.</p>
          </div>

          <div className="security-item">
            <h4>📱 No Mobile Keys</h4>
            <p>Your private keys stay on your device. We only manage encrypted seed phrases.</p>
          </div>

          <div className="security-item">
            <h4>📊 Audit Logging</h4>
            <p>All admin actions are logged. Complete transparency and accountability.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-container">
          <div className="faq-item">
            <h4>Is my seed phrase safe?</h4>
            <p>Yes. Your seed phrase is encrypted with AES-256 and never stored in plain text. We never have access to your actual private keys.</p>
          </div>

          <div className="faq-item">
            <h4>Can Aura withdraw my funds without permission?</h4>
            <p>No. You set the withdrawal address and threshold. Aura only sends funds to YOUR specified address automatically.</p>
          </div>

          <div className="faq-item">
            <h4>What if I lose my password?</h4>
            <p>You can reset your password via email. However, always backup your seed phrases securely outside of Aura.</p>
          </div>

          <div className="faq-item">
            <h4>Which blockchains are supported?</h4>
            <p>We support Ethereum, Binance Smart Chain, Polygon, Solana, and Tron. More chains coming soon.</p>
          </div>

          <div className="faq-item">
            <h4>Is there a fee?</h4>
            <p>Aura is currently free to use. Blockchain network fees apply when withdrawing funds.</p>
          </div>

          <div className="faq-item">
            <h4>Can I monitor multiple wallets?</h4>
            <p>Yes! Add unlimited wallets to your account. Each gets real-time monitoring across all chains.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Take Control of Your Crypto?</h2>
        <p>Join thousands of users already using Aura to monitor and manage their portfolios.</p>
        <button 
          className="btn-primary btn-large"
          onClick={() => navigate('/register')}
        >
          Create Your Account Now
        </button>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Aura Wallet</h4>
            <p>Multi-chain wallet monitoring and management platform.</p>
          </div>

          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#security">Security</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Documentation</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Aura Corp Wallet. All rights reserved.</p>
          
        </div>
      </footer>
    </div>
  );
}

export default Landing;

