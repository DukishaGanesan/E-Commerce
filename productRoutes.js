const express = require('express');
const Product = require('../models/product');
const router = express.Router();
const authMiddleware = require('../middleware/authmiddleware');
const jwt = require('jsonwebtoken');
router.get('/', async (req, res) => {
  const { search, category } = req.query;
  const filter = {};
  if (search) filter.name = { $regex: search, $options: 'i' };
  if (category) filter.category = category;
  const products = await Product.find(filter);
  res.json(products);
});

router.post('/', authMiddleware, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ msg: "Only admin can add products" });
  }

  const { name, description, category, price, image, stock } = req.body;
  try {
    const newProduct = new Product({ name, description, category, price, image, stock });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;