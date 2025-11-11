import React, { useState } from 'react';
import './WalletCard.css';

function WalletCard({ wallet, onDelete }) {
  const [showDetails, setShowDetails] = useState(false);

  const chains = [
    { name: 'Ethereum', key: 'ethereum', symbol: 'ETH', color: '#627EEA' },
    { name: 'BSC', key: 'bsc', symbol: 'BNB', color: '#F3BA2F' },
    { name: 'Polygon', key: 'polygon', symbol: 'MATIC', color: '#8247E5' },
    { name: 'Solana', key: 'solana', symbol: 'SOL', color: '#14F195' },
    { name: 'Tron', key: 'tron', symbol: 'TRX', color: '#FF0013' }
  ];

  const formatAddress = (address) => {
    if (!address) return 'N/A';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const hasBalance = () => {
    return chains.some(chain => parseFloat(wallet.balances[chain.key] || 0) > 0);
  };

  return (
    <div className={`wallet-card ${hasBalance() ? 'has-balance' : ''}`}>
      <div className="wallet-header">
        <div>
          <h3>{wallet.name}</h3>
          <span className="wallet-status">
            {wallet.isActive ? '🟢 Active' : '🔴 Inactive'}
          </span>
        </div>
        <button
          className="btn-delete"
          onClick={() => onDelete(wallet._id)}
          title="Delete wallet"
        >
          🗑️
        </button>
      </div>

      <div className="wallet-info">
        <div className="info-row">
          <span className="label">Withdrawal Address:</span>
          <span className="value monospace">
            {formatAddress(wallet.withdrawalAddress)}
          </span>
        </div>
        <div className="info-row">
          <span className="label">Min Threshold:</span>
          <span className="value">{wallet.minWithdrawalThreshold}</span>
        </div>
        <div className="info-row">
          <span className="label">Last Checked:</span>
          <span className="value">
            {wallet.lastChecked 
              ? new Date(wallet.lastChecked).toLocaleTimeString()
              : 'Never'}
          </span>
        </div>
      </div>

      <div className="balances-section">
        <h4>Chain Balances</h4>
        <div className="balances-grid">
          {chains.map(chain => {
            const balance = parseFloat(wallet.balances[chain.key] || 0);
            return (
              <div 
                key={chain.key} 
                className="balance-item"
                style={{ borderLeftColor: chain.color }}
              >
                <div className="balance-label">
                  <span className="chain-name">{chain.name}</span>
                  <span className="chain-symbol">{chain.symbol}</span>
                </div>
                <div className={`balance-value ${balance > 0 ? 'positive' : ''}`}>
                  {balance.toFixed(6)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button
        className="btn-toggle-details"
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? '▲ Hide Addresses' : '▼ Show Addresses'}
      </button>

      {showDetails && (
        <div className="addresses-section">
          <h4>Wallet Addresses</h4>
          {chains.map(chain => (
            <div key={chain.key} className="address-item">
              <span className="address-label">{chain.name}:</span>
              <code className="address-value">
                {wallet.addresses[chain.key] || 'N/A'}
              </code>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WalletCard;
