const {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
  sendAndConfirmTransaction
} = require('@solana/web3.js');
const bip39 = require('bip39');
const { derivePath } = require('ed25519-hd-key');

class SolanaHandler {
  constructor(rpcUrl) {
    this.connection = new Connection(rpcUrl, 'confirmed');
  }

  async generateWallet(mnemonic) {
    try {
      const seed = await bip39.mnemonicToSeed(mnemonic);
      const derivedSeed = derivePath("m/44'/501'/0'/0'", seed.toString('hex')).key;
      const keypair = Keypair.fromSeed(derivedSeed);
      
      return {
        address: keypair.publicKey.toString(),
        keypair: keypair
      };
    } catch (error) {
      throw new Error(`Failed to generate Solana wallet: ${error.message}`);
    }
  }

  async getBalance(address) {
    try {
      const publicKey = new PublicKey(address);
      const balance = await this.connection.getBalance(publicKey);
      return (balance / LAMPORTS_PER_SOL).toString();
    } catch (error) {
      console.error(`Error fetching Solana balance:`, error.message);
      return '0';
    }
  }

  async sendTransaction(mnemonic, toAddress) {
    try {
      const walletData = await this.generateWallet(mnemonic);
      const fromKeypair = walletData.keypair;
      const toPublicKey = new PublicKey(toAddress);
      const balance = await this.connection.getBalance(fromKeypair.publicKey);
      const rentExemption = await this.connection.getMinimumBalanceForRentExemption(0);
      const fee = 5000;
      const amountToSend = balance - rentExemption - fee;
      
      if (amountToSend <= 0) {
        throw new Error('Insufficient balance');
      }
      
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: fromKeypair.publicKey,
          toPubkey: toPublicKey,
          lamports: amountToSend
        })
      );
      
      const signature = await sendAndConfirmTransaction(
        this.connection,
        transaction,
        [fromKeypair]
      );
      
      return signature;
    } catch (error) {
      throw new Error(`Solana transaction failed: ${error.message}`);
    }
  }
}

module.exports = SolanaHandler;
