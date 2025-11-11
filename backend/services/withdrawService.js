const EthereumHandler = require('../utils/ethereum');
const SolanaHandler = require('../utils/solana');
const TronHandler = require('../utils/tron');
const chains = require('../config/chains');

class WithdrawService {
  constructor() {
    this.withdrawalInProgress = new Set();
  }

  async processWithdrawal(wallet, chain, mnemonic) {
    const withdrawalKey = `${wallet._id}-${chain}`;
    
    if (this.withdrawalInProgress.has(withdrawalKey)) {
      console.log(`⏳ Withdrawal already in progress for ${chain} (${wallet.name})`);
      return;
    }

    try {
      this.withdrawalInProgress.add(withdrawalKey);
      console.log(`🚀 Starting withdrawal from ${chain} (${wallet.name})`);
      
      let txHash;
      
      switch(chain) {
        case 'ethereum':
          txHash = await this.withdrawEthereum(mnemonic, wallet.withdrawalAddress);
          break;
        case 'bsc':
          txHash = await this.withdrawBSC(mnemonic, wallet.withdrawalAddress);
          break;
        case 'polygon':
          txHash = await this.withdrawPolygon(mnemonic, wallet.withdrawalAddress);
          break;
        case 'solana':
          txHash = await this.withdrawSolana(mnemonic, wallet.withdrawalAddress);
          break;
        case 'tron':
          txHash = await this.withdrawTron(mnemonic, wallet.withdrawalAddress);
          break;
        default:
          throw new Error(`Unsupported chain: ${chain}`);
      }
      
      console.log(`✅ Withdrawal successful on ${chain}! TX: ${txHash}`);
      this.logTransaction(wallet, chain, txHash);
      
    } catch (error) {
      console.error(`❌ Withdrawal failed on ${chain}:`, error.message);
    } finally {
      this.withdrawalInProgress.delete(withdrawalKey);
    }
  }

  async withdrawEthereum(mnemonic, toAddress) {
    const handler = new EthereumHandler(chains.ethereum.rpcUrl, chains.ethereum.derivationPath);
    return await handler.sendTransaction(mnemonic, toAddress);
  }

  async withdrawBSC(mnemonic, toAddress) {
    const handler = new EthereumHandler(chains.bsc.rpcUrl, chains.bsc.derivationPath);
    return await handler.sendTransaction(mnemonic, toAddress);
  }

  async withdrawPolygon(mnemonic, toAddress) {
    const handler = new EthereumHandler(chains.polygon.rpcUrl, chains.polygon.derivationPath);
    return await handler.sendTransaction(mnemonic, toAddress);
  }

  async withdrawSolana(mnemonic, toAddress) {
    const handler = new SolanaHandler(chains.solana.rpcUrl);
    return await handler.sendTransaction(mnemonic, toAddress);
  }

  async withdrawTron(mnemonic, toAddress) {
    const handler = new TronHandler(chains.tron.rpcUrl);
    return await handler.sendTransaction(mnemonic, toAddress);
  }

  logTransaction(wallet, chain, txHash) {
    console.log({
      walletId: wallet._id,
      walletName: wallet.name,
      chain: chain,
      txHash: txHash,
      timestamp: new Date()
    });
  }
}

module.exports = new WithdrawService();
