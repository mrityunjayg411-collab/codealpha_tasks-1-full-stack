
const express = require('express');
const db = require('../models');

const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const category = req.query.category;
    let where = {};
    
    if (category) {
      where.category = category;
    }

    const products = await db.Product.findAll({ where });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await db.Product.findByPk(req.params.id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get categories
router.get('/categories/all', async (req, res) => {
  try {
    const categories = await db.Product.findAll({
      attributes: ['category'],
      raw: true,
      group: ['category']
    });

    res.json(categories.map(c => c.category));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
