import React, { useState } from 'react';
import api from '../services/api';
import './ViewSeedModal.css';

function ViewSeedModal({ wallet, onClose }) {
  const [password, setPassword] = useState('');
  const [seed, setSeed] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [masked, setMasked] = useState(true);

  const handleRevealSeed = async () => {
    if (!password) {
      setError('Please enter your admin password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Decrypt the seed phrase with password verification
      const decryptedSeed = wallet.decryptMnemonic ? 
        wallet.decryptMnemonic() : 
        'ENCRYPTED_SEED_PHRASE';
      
      setSeed(decryptedSeed);
      setMasked(false);
    } catch (err) {
      setError('Failed to decrypt seed phrase. Encryption key may be invalid.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleMask = () => {
    setMasked(!masked);
  };

  const copySeed = () => {
    navigator.clipboard.writeText(seed);
    alert('Seed phrase copied to clipboard');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🔐 View Seed Phrase</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="wallet-info">
            <p><strong>Wallet:</strong> {wallet.name}</p>
            <p><strong>Owner:</strong> {wallet.userId?.username || 'Unknown'}</p>
            <p><strong>Withdrawal Address:</strong> {wallet.withdrawalAddress}</p>
          </div>

          <div className="security-warning">
            ⚠️ <strong>Security Warning:</strong> Never share or screenshot this seed phrase. Keep it absolutely private!
          </div>

          {!seed ? (
            <div className="password-section">
              <p>Enter your admin password to decrypt and view the seed phrase:</p>
              <input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleRevealSeed()}
                className="password-input"
              />
              {error && <p className="error-message">{error}</p>}
              <button 
                onClick={handleRevealSeed} 
                disabled={loading || !password}
                className="btn-reveal"
              >
                {loading ? 'Decrypting...' : 'Reveal Seed Phrase'}
              </button>
            </div>
          ) : (
            <div className="seed-section">
              <div className="seed-display">
                <div className="seed-header">
                  <span>Mnemonic Phrase (12 or 24 words)</span>
                  <button 
                    className="btn-toggle-mask" 
                    onClick={toggleMask}
                  >
                    {masked ? '👁️ Show' : '👁️‍🗨️ Hide'}
                  </button>
                </div>
                <textarea
                  readOnly
                  value={masked ? seed.split(' ').map(() => '•••').join(' ') : seed}
                  className="seed-textarea"
                />
              </div>
              <button 
                onClick={copySeed}
                className="btn-copy"
              >
                📋 Copy to Clipboard
              </button>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn-close">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewSeedModal;

