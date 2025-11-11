import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Dashboard from '../components/Dashboard';
import AddWallet from '../components/AddWallet';
import api from '../services/api';
import '../App.css';

function UserDashboard() {
  const [wallets, setWallets] = useState([]);
  const [showAddWallet, setShowAddWallet] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWallets();
    const interval = setInterval(fetchWallets, 2000);
    return () => clearInterval(interval);
  }, []);

  const fetchWallets = async () => {
    try {
      const response = await api.getWallets();
      setWallets(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching wallets:', error);
      setLoading(false);
    }
  };

  const handleAddWallet = async (walletData) => {
    try {
      await api.addWallet(walletData);
      setShowAddWallet(false);
      fetchWallets();
    } catch (error) {
      console.error('Error adding wallet:', error);
      throw error;
    }
  };

  const handleDeleteWallet = async (walletId) => {
    if (!window.confirm('Are you sure you want to delete this wallet?')) {
      return;
    }
    
    try {
      await api.deleteWallet(walletId);
      fetchWallets();
    } catch (error) {
      console.error('Error deleting wallet:', error);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <Navbar />

      <main className="app-main">
        {showAddWallet ? (
          <AddWallet
            onAdd={handleAddWallet}
            onCancel={() => setShowAddWallet(false)}
          />
        ) : (
          <>
            <div className="action-bar">
              <button 
                className="btn-primary"
                onClick={() => setShowAddWallet(true)}
              >
                ➕ Add New Wallet
              </button>
              <div className="status-indicator">
                <span className="status-dot active"></span>
                <span>Monitoring Active</span>
              </div>
            </div>

            <Dashboard 
              wallets={wallets}
              onDelete={handleDeleteWallet}
            />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>⚡ Real-time monitoring • Auto-withdrawal enabled</p>
        <p className="warning">⚠️ Keep your mnemonic phrases secure!</p>
      </footer>
    </div>
  );
}

export default UserDashboard;

