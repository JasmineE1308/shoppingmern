const express = require('express');
const router = express.Router();
const { getCart, addToCart, updateItem, removeItem } = require('../controllers/cartController');
const protect = require('../middleware/auth');

router.get('/', protect, getCart);
router.post('/', protect, addToCart);
router.put('/', protect, updateItem);
router.delete('/:productId', protect, removeItem);

module.exports = router;
