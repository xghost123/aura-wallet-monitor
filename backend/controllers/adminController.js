const User = require('../models/User');
const Wallet = require('../models/Wallet');

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });

    const userStats = await User.aggregate([
      {
        $group: {
          _id: null,
          totalUsers: { $sum: 1 },
          activeUsers: {
            $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
          },
          admins: {
            $sum: { $cond: [{ $eq: ['$role', 'admin'] }, 1, 0] }
          }
        }
      }
    ]);

    res.json({
      users,
      stats: userStats || { totalUsers: 0, activeUsers: 0, admins: 0 }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all wallets
exports.getAllWallets = async (req, res) => {
  try {
    const wallets = await Wallet.find({ isActive: true })
      .populate('userId', 'username email')
      .sort({ createdAt: -1 });

    const walletStats = await Wallet.aggregate([
      {
        $group: {
          _id: null,
          totalWallets: { $sum: 1 },
          activeWallets: {
            $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
          }
        }
      }
    ]);

    res.json({
      wallets,
      stats: walletStats || { totalWallets: 0, activeWallets: 0 }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    if (userId === req.userId.toString()) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }

    await User.findByIdAndDelete(userId);
    await Wallet.deleteMany({ userId });

    res.json({ message: 'User and associated wallets deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete wallet
exports.deleteWallet = async (req, res) => {
  try {
    const { walletId } = req.params;

    await Wallet.findByIdAndDelete(walletId);

    res.json({ message: 'Wallet deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user details
exports.getUserDetails = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const wallets = await Wallet.find({ userId, isActive: true });

    res.json({ user, wallets });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Toggle user status
exports.toggleUserStatus = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({
      message: `User ${user.isActive ? 'activated' : 'deactivated'} successfully`,
      user
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

