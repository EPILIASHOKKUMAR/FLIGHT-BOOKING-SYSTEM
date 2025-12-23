const express = require('express');
const router = express.Router();
const { createBooking, getAllBookings, getBookingByPNR, downloadTicket } = require('../controllers/bookingController');

router.post('/', createBooking);
router.get('/', getAllBookings);
router.get('/:pnr', getBookingByPNR);
router.get('/:pnr/ticket', downloadTicket);

module.exports = router;
