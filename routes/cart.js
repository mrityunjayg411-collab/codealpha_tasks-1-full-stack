const express = require('express');
const db = require('../models');

const router = express.Router();

const checkAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  next();
};

// Get cart
router.get('/', checkAuth, async (req, res) => {
  try {
    const cartItems = await db.Cart.findAll({
      where: { userId: req.session.userId },
      include: [{ model: db.Product }]
    });

    const total = cartItems.reduce((sum, item) => sum + (item.Product.price * item.quantity), 0);

    res.json({ items: cartItems, total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add to cart
router.post('/add', checkAuth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const product = await db.Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    let cartItem = await db.Cart.findOne({
      where: { userId: req.session.userId, productId }
    });

    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = await db.Cart.create({
        userId: req.session.userId,
        productId,
        quantity
      });
    }

    res.json({ message: 'Added to cart', cartItem });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove from cart
router.delete('/:cartId', checkAuth, async (req, res) => {
  try {
    const cartItem = await db.Cart.findByPk(req.params.cartId);

    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    if (cartItem.userId !== req.session.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await cartItem.destroy();
    res.json({ message: 'Removed from cart' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update quantity
router.put('/:cartId', checkAuth, async (req, res) => {
  try {
    const { quantity } = req.body;
    const cartItem = await db.Cart.findByPk(req.params.cartId);

    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    if (cartItem.userId !== req.session.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    cartItem.quantity = quantity;
    await cartItem.save();
    res.json(cartItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Clear cart
router.delete('/', checkAuth, async (req, res) => {
  try {
    await db.Cart.destroy({ where: { userId: req.session.userId } });
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
