const TronWeb = require('tronweb');
const bip39 = require('bip39');

class TronHandler {
  constructor(rpcUrl) {
    this.tronWeb = new TronWeb({
      fullHost: rpcUrl
    });
  }

  async generateWallet(mnemonic) {
    try {
      const seed = await bip39.mnemonicToSeed(mnemonic);
      const privateKey = seed.slice(0, 32).toString('hex');
      const address = this.tronWeb.address.fromPrivateKey(privateKey);
      
      return {
        address: address,
        privateKey: privateKey
      };
    } catch (error) {
      throw new Error(`Failed to generate Tron wallet: ${error.message}`);
    }
  }

  async getBalance(address) {
    try {
      const balance = await this.tronWeb.trx.getBalance(address);
      return (balance / 1000000).toString();
    } catch (error) {
      console.error(`Error fetching Tron balance:`, error.message);
      return '0';
    }
  }

  async sendTransaction(mnemonic, toAddress) {
    try {
      const walletData = await this.generateWallet(mnemonic);
      this.tronWeb.setPrivateKey(walletData.privateKey);
      const balance = await this.tronWeb.trx.getBalance(walletData.address);
      const fee = 1100000;
      const amountToSend = balance - fee;
      
      if (amountToSend <= 0) {
        throw new Error('Insufficient balance');
      }
      
      const transaction = await this.tronWeb.trx.sendTransaction(
        toAddress,
        amountToSend
      );
      
      return transaction.txid;
    } catch (error) {
      throw new Error(`Tron transaction failed: ${error.message}`);
    }
  }
}

module.exports = TronHandler;
