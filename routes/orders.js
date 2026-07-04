const express = require('express');
const db = require('../models');

const router = express.Router();

const checkAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  next();
};

// Create order
router.post('/create', checkAuth, async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    const cartItems = await db.Cart.findAll({
      where: { userId: req.session.userId },
      include: [{ model: db.Product }]
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const totalPrice = cartItems.reduce((sum, item) => sum + (item.Product.price * item.quantity), 0);

    const order = await db.Order.create({
      userId: req.session.userId,
      totalPrice,
      shippingAddress,
      paymentMethod,
      status: 'pending'
    });

    // Create order items
    for (const cartItem of cartItems) {
      await db.OrderItem.create({
        orderId: order.id,
        productId: cartItem.productId,
        quantity: cartItem.quantity,
        price: cartItem.Product.price
      });

      // Update product stock
      cartItem.Product.stock -= cartItem.quantity;
      await cartItem.Product.save();
    }

    // Clear cart
    await db.Cart.destroy({ where: { userId: req.session.userId } });

    res.status(201).json({ 
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user orders
router.get('/', checkAuth, async (req, res) => {
  try {
    const orders = await db.Order.findAll({
      where: { userId: req.session.userId },
      include: [{ model: db.OrderItem, include: [{ model: db.Product }] }]
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get order by ID
router.get('/:id', checkAuth, async (req, res) => {
  try {
    const order = await db.Order.findByPk(req.params.id, {
      include: [{ model: db.OrderItem, include: [{ model: db.Product }] }]
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.userId !== req.session.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
