const mongoose = require('mongoose');
const CryptoJS = require('crypto-js');

const walletSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  encryptedMnemonic: {
    type: String,
    required: true
  },
  addresses: {
    ethereum: String,
    bsc: String,
    polygon: String,
    solana: String,
    tron: String
  },
  balances: {
    ethereum: { type: String, default: '0' },
    bsc: { type: String, default: '0' },
    polygon: { type: String, default: '0' },
    solana: { type: String, default: '0' },
    tron: { type: String, default: '0' }
  },
  withdrawalAddress: {
    type: String,
    required: true
  },
  minWithdrawalThreshold: {
    type: String,
    default: '0.001'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastChecked: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Encrypt mnemonic before saving
walletSchema.methods.encryptMnemonic = function(mnemonic) {
  const secret = process.env.ENCRYPTION_KEY || 'your-secret-key-change-this';
  return CryptoJS.AES.encrypt(mnemonic, secret).toString();
};

// Decrypt mnemonic
walletSchema.methods.decryptMnemonic = function() {
  const secret = process.env.ENCRYPTION_KEY || 'your-secret-key-change-this';
  const bytes = CryptoJS.AES.decrypt(this.encryptedMnemonic, secret);
  return bytes.toString(CryptoJS.enc.Utf8);
};

module.exports = mongoose.model('Wallet', walletSchema);

