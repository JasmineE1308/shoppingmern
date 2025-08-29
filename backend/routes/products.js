const express = require('express');
const router = express.Router();
const { listProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const protect = require('../middleware/auth');

router.get('/', listProducts);
router.get('/:id', getProduct);

// Protected product management (for admin/demo)
router.post('/', protect, createProduct);
router.put('/:id', protect, updateProduct);
router.delete('/:id', protect, deleteProduct);

module.exports = router;
