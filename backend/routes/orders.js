const express = require('express');
const router = express.Router();
const { placeOrder, listOrders } = require('../controllers/orderController');
const protect = require('../middleware/auth');

router.post('/', protect, placeOrder);
router.get('/', protect, listOrders);

module.exports = router;
