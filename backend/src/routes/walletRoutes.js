const express = require('express');
const router = express.Router();
const { getWallet, addFunds, deductFunds, getTransactions } = require('../controllers/walletController');

router.get('/', getWallet);
router.post('/add', addFunds);
router.post('/deduct', deductFunds);
router.get('/transactions', getTransactions);

module.exports = router;
