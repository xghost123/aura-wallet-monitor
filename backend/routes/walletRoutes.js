const express = require('express');
const router = express.Router();
const WalletService = require('../services/walletService');
const { verifyToken } = require('../middleware/auth');

// All routes require authentication
router.use(verifyToken);

// Get user's wallets only
router.get('/', async (req, res) => {
  try {
    const wallets = await WalletService.getUserWallets(req.userId);
    res.json(wallets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single wallet (must belong to user)
router.get('/:id', async (req, res) => {
  try {
    const wallet = await WalletService.getWallet(req.params.id, req.userId);
    if (!wallet) {
      return res.status(404).json({ error: 'Wallet not found' });
    }
    res.json(wallet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new wallet (tied to current user)
router.post('/', async (req, res) => {
  try {
    const { name, mnemonic, withdrawalAddress, minThreshold } = req.body;
    
    if (!name || !mnemonic || !withdrawalAddress) {
      return res.status(400).json({ 
        error: 'Missing required fields: name, mnemonic, withdrawalAddress' 
      });
    }
    
    const wallet = await WalletService.addWallet(
      req.userId,
      name,
      mnemonic,
      withdrawalAddress,
      minThreshold
    );
    
    res.status(201).json(wallet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete wallet (user can only delete their own)
router.delete('/:id', async (req, res) => {
  try {
    const wallet = await WalletService.deleteWallet(req.params.id, req.userId);
    res.json({ message: 'Wallet deleted successfully', wallet });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

