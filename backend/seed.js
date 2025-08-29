const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mern-shopping-cart';

const products = [
  { title: 'Wireless Headphones', description: 'Bluetooth over-ear headphones', price: 59.99, image: '', countInStock: 10 },
  { title: 'Mechanical Keyboard', description: 'RGB mechanical keyboard', price: 89.99, image: '', countInStock: 5 },
  { title: 'Gaming Mouse', description: 'High precision gaming mouse', price: 39.99, image: '', countInStock: 15 }
];

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Seeded products');
    process.exit(0);
  }).catch(err => { console.error(err); process.exit(1); });
