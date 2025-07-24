const express = require('express');
const router = express.Router();
const Order = require('../models/order');
const Product = require('../models/product');


router.post('/', async (req, res) => {
  const { user, productId, productName, price } = req.body;

  try {
    const product = await Product.findById(productId);

    if (!product || product.stock <= 0) {
      return res.status(400).json({ message: 'Product out of stock or not found' });
    }

  
    product.stock -= 1;
    await product.save();


    res.json({ message: 'Order placed successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to place order' });
  }
});

module.exports = router;
