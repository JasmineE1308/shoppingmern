const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.placeOrder = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) return res.status(400).json({ error: 'Cart is empty' });
    let total = 0;
    const items = cart.items.map(i => {
      total += i.qty * i.product.price;
      return { product: i.product._id, qty: i.qty, price: i.product.price };
    });
    const order = await Order.create({ user: req.user._id, items, total });
    // clear cart
    cart.items = [];
    await cart.save();
    res.status(201).json(order);
  } catch (err) { next(err); }
};

exports.listOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product');
    res.json(orders);
  } catch (err) { next(err); }
};
