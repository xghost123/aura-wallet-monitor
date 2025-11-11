const { ethers } = require('ethers');

class EthereumHandler {
  constructor(rpcUrl, derivationPath) {
    this.provider = new ethers.JsonRpcProvider(rpcUrl);
    this.derivationPath = derivationPath;
  }

  async generateWallet(mnemonic) {
    try {
      const wallet = ethers.Wallet.fromPhrase(mnemonic, this.provider);
      return {
        address: wallet.address,
        privateKey: wallet.privateKey
      };
    } catch (error) {
      throw new Error(`Failed to generate Ethereum wallet: ${error.message}`);
    }
  }

  async getBalance(address) {
    try {
      const balance = await this.provider.getBalance(address);
      return ethers.formatEther(balance);
    } catch (error) {
      console.error(`Error fetching balance for ${address}:`, error.message);
      return '0';
    }
  }

  async sendTransaction(mnemonic, toAddress) {
    try {
      const wallet = ethers.Wallet.fromPhrase(mnemonic, this.provider);
      const feeData = await this.provider.getFeeData();
      const gasPrice = feeData.gasPrice;
      const gasLimit = 21000n;
      const gasCost = gasPrice * gasLimit;
      const balance = await this.provider.getBalance(wallet.address);
      const amountToSend = balance - gasCost;
      
      if (amountToSend <= 0) {
        throw new Error('Insufficient balance to cover gas fees');
      }
      
      const tx = await wallet.sendTransaction({
        to: toAddress,
        value: amountToSend,
        gasLimit: gasLimit,
        gasPrice: gasPrice
      });
      
      await tx.wait();
      return tx.hash;
    } catch (error) {
      throw new Error(`Transaction failed: ${error.message}`);
    }
  }
}

module.exports = EthereumHandler;
