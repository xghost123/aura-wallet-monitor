import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import UserList from '../components/UserList';
import AllWallets from '../components/AllWallets';
import AdminStatsPanel from '../components/AdminStatsPanel';
import AdminWalletTable from '../components/AdminWalletTable';
import ViewSeedModal from '../components/ViewSeedModal';
import api from '../services/api';
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalWallets: 0,
    activeWallets: 0,
    totalBalance: 0,
    chainBreakdown: {}
  });
  const [wallets, setWallets] = useState([]);
  const [modalData, setModalData] = useState({ open: false, wallet: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const [usersRes, walletsRes] = await Promise.all([
        api.admin.getAllUsers(),
        api.admin.getAllWallets()
      ]);
      
      const walletsData = walletsRes.data.wallets || [];
      setWallets(walletsData);

      // Calculate total balance and chain breakdown
      let totalBalance = 0;
      const chainBreakdown = {
        ethereum: 0,
        bsc: 0,
        polygon: 0,
        solana: 0,
        tron: 0
      };

      walletsData.forEach(wallet => {
        Object.entries(wallet.balances || {}).forEach(([chain, balance]) => {
          const balNum = parseFloat(balance || 0);
          totalBalance += balNum;
          if (chainBreakdown.hasOwnProperty(chain)) {
            chainBreakdown[chain] += balNum;
          }
        });
      });

      setStats({
        totalUsers: usersRes.data.stats.totalUsers,
        activeUsers: usersRes.data.stats.activeUsers,
        totalWallets: walletsRes.data.stats.totalWallets,
        activeWallets: walletsRes.data.stats.activeWallets,
        totalBalance,
        chainBreakdown
      });

      setLoading(false);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setLoading(false);
    }
  };

  const handleViewSeed = (wallet) => {
    setModalData({ open: true, wallet });
  };

  const closeSeedModal = () => {
    setModalData({ open: false, wallet: null });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading Admin Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <Navbar />

      <main className="app-main admin-main">
        <Routes>
          <Route path="/" element={
            <>
              <div className="admin-header">
                <h1>🛡️ Admin Dashboard</h1>
                <p>Manage users and wallets across the platform</p>
              </div>

              {/* NEW: Advanced Stats Panel with Total Balance */}
              <AdminStatsPanel stats={stats} />

              {/* ORIGINAL: Dashboard Stats */}
              <div className="dashboard-stats">
                <div className="stat-card">
                  <h3>Total Users</h3>
                  <p className="stat-value">{stats.totalUsers}</p>
                  <span className="stat-label">{stats.activeUsers} active</span>
                </div>
                <div className="stat-card">
                  <h3>Total Wallets</h3>
                  <p className="stat-value">{stats.totalWallets}</p>
                  <span className="stat-label">{stats.activeWallets} active</span>
                </div>
                <div className="stat-card">
                  <h3>Chains Monitored</h3>
                  <p className="stat-value">5</p>
                  <span className="stat-label">ETH • BSC • Polygon • SOL • TRX</span>
                </div>
              </div>

              {/* NEW: Advanced Wallet Table Section */}
              <div className="admin-section">
                <h2>All Platform Wallets</h2>
                <AdminWalletTable 
                  wallets={wallets} 
                  onViewSeed={handleViewSeed}
                  onRefresh={fetchStats}
                />
              </div>

              {/* ORIGINAL: Admin Actions */}
              <div className="admin-actions">
                <button 
                  className="btn-primary" 
                  onClick={() => navigate('/admin/users')}
                >
                  👥 Manage Users
                </button>
                <button 
                  className="btn-primary" 
                  onClick={() => navigate('/admin/wallets')}
                >
                  📊 View All Wallets
                </button>
                <button 
                  className="btn-primary" 
                  onClick={fetchStats}
                >
                  🔄 Refresh Data
                </button>
              </div>
            </>
          } />
          
          {/* ORIGINAL: Routes */}
          <Route path="/users" element={<UserList onUpdate={fetchStats} />} />
          <Route path="/wallets" element={<AllWallets onUpdate={fetchStats} />} />
        </Routes>
      </main>

      {/* NEW: Seed Phrase Modal */}
      {modalData.open && (
        <ViewSeedModal 
          wallet={modalData.wallet} 
          onClose={closeSeedModal}
        />
      )}

      <footer className="app-footer">
        <p>🔒 Admin Panel • Manage with care</p>
      </footer>
    </div>
  );
}

export default AdminDashboard;

