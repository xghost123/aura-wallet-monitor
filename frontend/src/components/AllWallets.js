import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './AllWallets.css';

function AllWallets({ onUpdate }) {
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWallets();
    const interval = setInterval(fetchWallets, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchWallets = async () => {
    try {
      const response = await api.admin.getAllWallets();
      setWallets(response.data.wallets);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching wallets:', error);
      setLoading(false);
    }
  };

  const handleDeleteWallet = async (walletId) => {
    if (!window.confirm('Delete this wallet?')) return;

    try {
      await api.admin.deleteWallet(walletId);
      fetchWallets();
      onUpdate();
    } catch (error) {
      console.error('Error deleting wallet:', error);
    }
  };

  const getTotalBalance = (wallet) => {
    return Object.values(wallet.balances || {})
      .reduce((sum, bal) => sum + parseFloat(bal || 0), 0)
      .toFixed(6);
  };

  if (loading) {
    return <div className="loading-container"><div className="spinner"></div></div>;
  }

  return (
    <div className="all-wallets-container">
      <h2>All Wallets</h2>
      
      <div className="wallets-table">
        <table>
          <thead>
            <tr>
              <th>Wallet Name</th>
              <th>Owner</th>
              <th>ETH</th>
              <th>BSC</th>
              <th>Polygon</th>
              <th>Solana</th>
              <th>Tron</th>
              <th>Total Balance</th>
              <th>Last Checked</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {wallets.map(wallet => (
              <tr key={wallet._id}>
                <td><strong>{wallet.name}</strong></td>
                <td>{wallet.userId?.username || 'Unknown'}</td>
                <td>{parseFloat(wallet.balances?.ethereum || 0).toFixed(4)}</td>
                <td>{parseFloat(wallet.balances?.bsc || 0).toFixed(4)}</td>
                <td>{parseFloat(wallet.balances?.polygon || 0).toFixed(4)}</td>
                <td>{parseFloat(wallet.balances?.solana || 0).toFixed(4)}</td>
                <td>{parseFloat(wallet.balances?.tron || 0).toFixed(4)}</td>
                <td className="total-balance">{getTotalBalance(wallet)}</td>
                <td>
                  {wallet.lastChecked 
                    ? new Date(wallet.lastChecked).toLocaleTimeString()
                    : 'Never'}
                </td>
                <td>
                  <button
                    onClick={() => handleDeleteWallet(wallet._id)}
                    className="btn-action btn-delete"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AllWallets;

