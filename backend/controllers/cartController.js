const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart) return res.json({ items: [] });
    res.json(cart);
  } catch (err) { next(err); }
};

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, qty } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [{ product: productId, qty }] });
      return res.json(cart);
    }
    const existing = cart.items.find(i => i.product.toString() === productId);
    if (existing) existing.qty = existing.qty + qty;
    else cart.items.push({ product: productId, qty });
    cart.updatedAt = Date.now();
    await cart.save();
    res.json(cart);
  } catch (err) { next(err); }
};

exports.updateItem = async (req, res, next) => {
  try {
    const { productId, qty } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ error: 'Cart not found' });
    const item = cart.items.find(i => i.product.toString() === productId);
    if (!item) return res.status(404).json({ error: 'Item not in cart' });
    item.qty = qty;
    cart.updatedAt = Date.now();
    await cart.save();
    res.json(cart);
  } catch (err) { next(err); }
};

exports.removeItem = async (req, res, next) => {
  try {
    const productId = req.params.productId;
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ error: 'Cart not found' });
    cart.items = cart.items.filter(i => i.product.toString() !== productId);
    cart.updatedAt = Date.now();
    await cart.save();
    res.json(cart);
  } catch (err) { next(err); }
};
