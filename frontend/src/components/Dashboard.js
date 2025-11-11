import React from 'react';
import WalletCard from './WalletCard';
import './Dashboard.css';

function Dashboard({ wallets, onDelete }) {
  const getTotalBalance = () => {
    return wallets.reduce((total, wallet) => {
      const ethBalance = parseFloat(wallet.balances.ethereum || 0);
      const bscBalance = parseFloat(wallet.balances.bsc || 0);
      const polygonBalance = parseFloat(wallet.balances.polygon || 0);
      const solBalance = parseFloat(wallet.balances.solana || 0);
      const tronBalance = parseFloat(wallet.balances.tron || 0);
      
      return total + ethBalance + bscBalance + polygonBalance + solBalance + tronBalance;
    }, 0);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Wallets</h3>
          <p className="stat-value">{wallets.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Balance</h3>
          <p className="stat-value">{getTotalBalance().toFixed(6)}</p>
          <span className="stat-label">Combined across all chains</span>
        </div>
        <div className="stat-card">
          <h3>Chains Monitored</h3>
          <p className="stat-value">5</p>
          <span className="stat-label">ETH • BSC • Polygon • Solana • Tron</span>
        </div>
      </div>

      <div className="wallets-grid">
        {wallets.length === 0 ? (
          <div className="empty-state">
            <h3>No Wallets Added</h3>
            <p>Click "Add New Wallet" to start monitoring</p>
          </div>
        ) : (
          wallets.map(wallet => (
            <WalletCard
              key={wallet._id}
              wallet={wallet}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
