const Wallet = require('../models/Wallet');
const EthereumHandler = require('../utils/ethereum');
const SolanaHandler = require('../utils/solana');
const TronHandler = require('../utils/tron');
const WithdrawService = require('./withdrawService');
const chains = require('../config/chains');

class MonitorService {
  constructor() {
    this.isMonitoring = false;
    this.checkInterval = 1000; // Check every 1 second
    this.handlers = this.initializeHandlers();
  }

  initializeHandlers() {
    return {
      ethereum: new EthereumHandler(chains.ethereum.rpcUrl, chains.ethereum.derivationPath),
      bsc: new EthereumHandler(chains.bsc.rpcUrl, chains.bsc.derivationPath),
      polygon: new EthereumHandler(chains.polygon.rpcUrl, chains.polygon.derivationPath),
      solana: new SolanaHandler(chains.solana.rpcUrl),
      tron: new TronHandler(chains.tron.rpcUrl)
    };
  }

  async startMonitoring() {
    if (this.isMonitoring) {
      console.log('⚠️  Monitoring already running');
      return;
    }

    this.isMonitoring = true;
    console.log('🔍 Starting wallet monitoring service...');
    
    this.monitorLoop();
  }

  async monitorLoop() {
    while (this.isMonitoring) {
      try {
        await this.checkAllWallets();
      } catch (error) {
        console.error('❌ Monitoring error:', error.message);
      }
      
      await this.sleep(this.checkInterval);
    }
  }

  async checkAllWallets() {
    try {
      const wallets = await Wallet.find({ isActive: true });
      
      for (const wallet of wallets) {
        await this.checkWalletBalances(wallet);
      }
    } catch (error) {
      console.error('Error checking wallets:', error.message);
    }
  }

  async checkWalletBalances(wallet) {
    const mnemonic = wallet.decryptMnemonic();
    const chainList = ['ethereum', 'bsc', 'polygon', 'solana', 'tron'];
    
    for (const chain of chainList) {
      try {
        const address = wallet.addresses[chain];
        if (!address) continue;
        
        const handler = this.handlers[chain];
        const balance = await handler.getBalance(address);
        const balanceNum = parseFloat(balance);
        
        await this.updateWalletBalance(wallet._id, chain, balance);
        
        const threshold = parseFloat(wallet.minWithdrawalThreshold);
        if (balanceNum > threshold && balanceNum > 0) {
          console.log(`💰 Balance detected on ${chain}: ${balance} (Wallet: ${wallet.name})`);
          await WithdrawService.processWithdrawal(wallet, chain, mnemonic);
        }
      } catch (error) {
        console.error(`Error checking ${chain} for wallet ${wallet.name}:`, error.message);
      }
    }
  }

  async updateWalletBalance(walletId, chain, balance) {
    try {
      const updateObj = {};
      updateObj[`balances.${chain}`] = balance;
      updateObj.lastChecked = new Date();
      
      await Wallet.findByIdAndUpdate(walletId, updateObj);
    } catch (error) {
      console.error('Error updating balance:', error.message);
    }
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  stopMonitoring() {
    this.isMonitoring = false;
    console.log('⏹️  Monitoring stopped');
  }
}

module.exports = MonitorService;
