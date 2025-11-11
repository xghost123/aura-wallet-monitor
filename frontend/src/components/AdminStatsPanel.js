import React from 'react';
import './AdminStatsPanel.css';

function AdminStatsPanel({ stats }) {
  const chains = [
    { name: 'Ethereum', key: 'ethereum', icon: '⟠', color: '#627EEA' },
    { name: 'BSC', key: 'bsc', icon: '🟡', color: '#F3BA2F' },
    { name: 'Polygon', key: 'polygon', icon: '💜', color: '#8247E5' },
    { name: 'Solana', key: 'solana', icon: '🟢', color: '#14F195' },
    { name: 'Tron', key: 'tron', icon: '🔴', color: '#FF0013' }
  ];

  return (
    <div className="admin-stats-panel">
      <div className="total-balance-card">
        <div className="balance-header">
          <h3>Total Platform Balance</h3>
          <span className="live-indicator">● LIVE</span>
        </div>
        <div className="balance-value">
          ${stats.totalBalance.toFixed(2)}
        </div>
        <p className="balance-subtitle">Across all users and chains</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>👥 Total Users</h4>
          <p className="stat-big">{stats.totalUsers}</p>
          <p className="stat-small">{stats.activeUsers} active</p>
        </div>

        <div className="stat-card">
          <h4>💼 Total Wallets</h4>
          <p className="stat-big">{stats.totalWallets}</p>
          <p className="stat-small">{stats.activeWallets} active</p>
        </div>

        <div className="stat-card">
          <h4>📊 Avg Balance/Wallet</h4>
          <p className="stat-big">
            ${stats.totalWallets > 0 ? (stats.totalBalance / stats.totalWallets).toFixed(2) : '0'}
          </p>
          <p className="stat-small">Per wallet average</p>
        </div>
      </div>

      <div className="chain-breakdown">
        <h3>💰 Balance by Chain</h3>
        <div className="chain-cards">
          {chains.map(chain => (
            <div key={chain.key} className="chain-card">
              <div className="chain-icon" style={{ color: chain.color }}>
                {chain.icon}
              </div>
              <div className="chain-info">
                <span className="chain-name">{chain.name}</span>
                <span className="chain-balance">
                  {(stats.chainBreakdown[chain.key] || 0).toFixed(4)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminStatsPanel;

