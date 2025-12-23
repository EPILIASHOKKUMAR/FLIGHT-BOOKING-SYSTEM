const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema({
  balance: {
    type: Number,
    default: 50000,
  },
  transactions: [{
    type: {
      type: String,
      enum: ['credit', 'debit'],
    },
    amount: Number,
    description: String,
    timestamp: {
      type: Date,
      default: Date.now,
    },
  }],
}, { timestamps: true });

module.exports = mongoose.model('Wallet', walletSchema);
