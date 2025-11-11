const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.use(verifyToken, isAdmin);

router.get('/users', adminController.getAllUsers);
router.get('/users/:userId', adminController.getUserDetails);
router.delete('/users/:userId', adminController.deleteUser);
router.patch('/users/:userId/toggle-status', adminController.toggleUserStatus);

router.get('/wallets', adminController.getAllWallets);
router.delete('/wallets/:walletId', adminController.deleteWallet);

module.exports = router;

