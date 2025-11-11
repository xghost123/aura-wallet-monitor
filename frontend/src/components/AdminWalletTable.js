import React from 'react';
import './AdminWalletTable.css';

function AdminWalletTable({ wallets, onViewSeed, onRefresh }) {
  const getTotalBalance = (wallet) => {
    return Object.values(wallet.balances || {})
      .reduce((sum, bal) => sum + parseFloat(bal || 0), 0)
      .toFixed(6);
  };

  const formatAddress = (address) => {
    if (!address) return 'N/A';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="admin-wallet-table-container">
      <div className="table-header">
        <h3>All Platform Wallets ({wallets.length})</h3>
        <button className="btn-refresh" onClick={onRefresh}>
          🔄 Refresh
        </button>
      </div>

      <div className="table-wrapper">
        <table className="admin-wallet-table">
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
              <th>Withdrawal Addr</th>
              <th>Last Checked</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {wallets.length === 0 ? (
              <tr className="empty-row">
                <td colSpan="11">No wallets found</td>
              </tr>
            ) : (
              wallets.map(wallet => (
                <tr key={wallet._id} className="wallet-row">
                  <td className="wallet-name">
                    <strong>{wallet.name}</strong>
                  </td>
                  <td className="owner">
                    {wallet.userId?.username || 'Unknown'}
                  </td>
                  <td className="balance">
                    {parseFloat(wallet.balances?.ethereum || 0).toFixed(4)}
                  </td>
                  <td className="balance">
                    {parseFloat(wallet.balances?.bsc || 0).toFixed(4)}
                  </td>
                  <td className="balance">
                    {parseFloat(wallet.balances?.polygon || 0).toFixed(4)}
                  </td>
                  <td className="balance">
                    {parseFloat(wallet.balances?.solana || 0).toFixed(4)}
                  </td>
                  <td className="balance">
                    {parseFloat(wallet.balances?.tron || 0).toFixed(4)}
                  </td>
                  <td className="total-balance">
                    <span className="badge">{getTotalBalance(wallet)}</span>
                  </td>
                  <td className="address">
                    {formatAddress(wallet.withdrawalAddress)}
                  </td>
                  <td className="timestamp">
                    {wallet.lastChecked 
                      ? new Date(wallet.lastChecked).toLocaleTimeString()
                      : 'Never'}
                  </td>
                  <td className="actions">
                    <button 
                      className="btn-action btn-view-seed"
                      onClick={() => onViewSeed(wallet)}
                      title="View encrypted seed phrase"
                    >
                      👁️ Seed
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminWalletTable;

