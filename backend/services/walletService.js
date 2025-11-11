const Wallet = require('../models/Wallet');
const bip39 = require('bip39');
const EthereumHandler = require('../utils/ethereum');
const SolanaHandler = require('../utils/solana');
const TronHandler = require('../utils/tron');
const chains = require('../config/chains');

class WalletService {
  async addWallet(userId, name, mnemonic, withdrawalAddress, minThreshold) {
    try {
      // Validate mnemonic
      if (!bip39.validateMnemonic(mnemonic)) {
        throw new Error('Invalid mnemonic phrase');
      }

      // Generate addresses for all chains
      const addresses = {};
      
      // Ethereum-based chains
      const ethHandler = new EthereumHandler(chains.ethereum.rpcUrl, chains.ethereum.derivationPath);
      const ethWallet = await ethHandler.generateWallet(mnemonic);
      addresses.ethereum = ethWallet.address;
      addresses.bsc = ethWallet.address;
      addresses.polygon = ethWallet.address;
      
      // Solana
      const solHandler = new SolanaHandler(chains.solana.rpcUrl);
      const solWallet = await solHandler.generateWallet(mnemonic);
      addresses.solana = solWallet.address;
      
      // Tron
      const tronHandler = new TronHandler(chains.tron.rpcUrl);
      const tronWallet = await tronHandler.generateWallet(mnemonic);
      addresses.tron = tronWallet.address;

      // Create wallet instance with userId
      const wallet = new Wallet({
        userId,
        name,
        addresses,
        withdrawalAddress,
        minWithdrawalThreshold: minThreshold || '0.001'
      });

      wallet.encryptedMnemonic = wallet.encryptMnemonic(mnemonic);
      await wallet.save();
      
      return wallet;
    } catch (error) {
      throw new Error(`Failed to add wallet: ${error.message}`);
    }
  }

  async getUserWallets(userId) {
    try {
      return await Wallet.find({ userId, isActive: true });
    } catch (error) {
      throw new Error(`Failed to fetch wallets: ${error.message}`);
    }
  }

  async getWallet(walletId, userId) {
    try {
      return await Wallet.findOne({ _id: walletId, userId });
    } catch (error) {
      throw new Error(`Failed to fetch wallet: ${error.message}`);
    }
  }

  async deleteWallet(walletId, userId) {
    try {
      return await Wallet.findOneAndUpdate(
        { _id: walletId, userId },
        { isActive: false },
        { new: true }
      );
    } catch (error) {
      throw new Error(`Failed to delete wallet: ${error.message}`);
    }
  }

  async updateBalance(walletId, chain, balance) {
    try {
      const updateObj = {};
      updateObj[`balances.${chain}`] = balance;
      updateObj.lastChecked = new Date();
      
      return await Wallet.findByIdAndUpdate(
        walletId,
        updateObj,
        { new: true }
      );
    } catch (error) {
      throw new Error(`Failed to update balance: ${error.message}`);
    }
  }
}

module.exports = new WalletService();

