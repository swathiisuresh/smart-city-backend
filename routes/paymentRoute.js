const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

// Destructure 'protect' from your middleware file
const { protect } = require('../middleware/authMiddleware'); 

// Now use 'protect' as the middleware
router.post('/create-checkout-session', protect, paymentController.createCheckoutSession);
router.post('/verify-payment', protect, paymentController.verifyPayment);

module.exports = router;