const Wallet = require('../models/Wallet');

// Get or create wallet
const getOrCreateWallet = async () => {
  let wallet = await Wallet.findOne();
  if (!wallet) {
    wallet = await Wallet.create({ balance: 50000 });
  }
  return wallet;
};

// GET /api/wallet
const getWallet = async (req, res) => {
  try {
    const wallet = await getOrCreateWallet();
    res.json({
      balance: wallet.balance,
      transactions: wallet.transactions.slice(-10).reverse(),
    });
  } catch (error) {
    console.error('Get wallet error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/wallet/add
const addFunds = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    const wallet = await getOrCreateWallet();
    wallet.balance += amount;
    wallet.transactions.push({
      type: 'credit',
      amount,
      description: 'Funds added',
    });
    await wallet.save();

    res.json({
      balance: wallet.balance,
      message: `₹${amount} added successfully`,
    });
  } catch (error) {
    console.error('Add funds error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/wallet/deduct
const deductFunds = async (req, res) => {
  try {
    const { amount, description } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    const wallet = await getOrCreateWallet();

    if (wallet.balance < amount) {
      return res.status(400).json({ message: 'Insufficient wallet balance' });
    }

    wallet.balance -= amount;
    wallet.transactions.push({
      type: 'debit',
      amount,
      description: description || 'Flight booking',
    });
    await wallet.save();

    res.json({
      balance: wallet.balance,
      message: `₹${amount} deducted successfully`,
    });
  } catch (error) {
    console.error('Deduct funds error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/wallet/transactions - Full transaction history with stats
const getTransactions = async (req, res) => {
  try {
    const wallet = await getOrCreateWallet();
    const transactions = wallet.transactions.slice().reverse();
    
    const totalCredits = wallet.transactions
      .filter(t => t.type === 'credit')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalDebits = wallet.transactions
      .filter(t => t.type === 'debit')
      .reduce((sum, t) => sum + t.amount, 0);

    res.json({
      transactions,
      totalCredits,
      totalDebits,
      transactionCount: transactions.length,
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getWallet, addFunds, deductFunds, getOrCreateWallet, getTransactions };
