import React, { useState } from 'react';
import './AddWallet.css';

function AddWallet({ onAdd, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    mnemonic: '',
    withdrawalAddress: '',
    minThreshold: '0.001'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const words = formData.mnemonic.trim().split(/\s+/);
      if (words.length !== 12 && words.length !== 24) {
        throw new Error('Mnemonic must be 12 or 24 words');
      }

      await onAdd(formData);
      
      setFormData({
        name: '',
        mnemonic: '',
        withdrawalAddress: '',
        minThreshold: '0.001'
      });
    } catch (err) {
      setError(err.message || 'Failed to add wallet');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-wallet-container">
      <div className="add-wallet-card">
        <h2>Add New Wallet</h2>
        <p className="form-description">
          Enter your mnemonic phrase to monitor this wallet across all supported chains
        </p>

        {error && (
          <div className="error-message">
            ❌ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="wallet-form">
          <div className="form-group">
            <label htmlFor="name">Wallet Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="My Wallet 1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="mnemonic">Mnemonic Phrase (12 or 24 words) *</label>
            <textarea
              id="mnemonic"
              name="mnemonic"
              value={formData.mnemonic}
              onChange={handleChange}
              placeholder="word1 word2 word3 ..."
              rows="3"
              required
            />
            <small className="form-hint">
              ⚠️ Your mnemonic will be encrypted before storage
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="withdrawalAddress">Withdrawal Address *</label>
            <input
              type="text"
              id="withdrawalAddress"
              name="withdrawalAddress"
              value={formData.withdrawalAddress}
              onChange={handleChange}
              placeholder="0x... or Solana/Tron address"
              required
            />
            <small className="form-hint">
              Funds will be sent to this address when detected
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="minThreshold">Minimum Withdrawal Threshold</label>
            <input
              type="number"
              id="minThreshold"
              name="minThreshold"
              value={formData.minThreshold}
              onChange={handleChange}
              step="0.001"
              min="0"
              placeholder="0.001"
            />
            <small className="form-hint">
              Minimum balance required to trigger withdrawal
            </small>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add Wallet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddWallet;
