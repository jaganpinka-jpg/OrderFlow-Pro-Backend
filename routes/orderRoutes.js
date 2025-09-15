const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { mockOrders } = require('../utils/backendMockData');

// @route   GET /api/orders
// @desc    Get all orders
// @access  Public
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/orders
// @desc    Add a new order
// @access  Public
router.post('/', async (req, res) => {
  const { id, buyer_id, seller_id, order_number, status, total_amount, payment_status, shipping_address, notes } = req.body;

  try {
    const newOrder = new Order({
      id,
      buyer_id,
      seller_id,
      order_number,
      status,
      total_amount,
      payment_status,
      shipping_address,
      notes,
      created_at: new Date(),
      updated_at: new Date(),
    });

    const order = await newOrder.save();
    res.status(201).json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/orders/:id
// @desc    Update an order
// @access  Public
router.put('/:id', async (req, res) => {
  const { buyer_id, seller_id, order_number, status, total_amount, payment_status, shipping_address, notes } = req.body;

  const orderFields = {
    buyer_id,
    seller_id,
    order_number,
    status,
    total_amount,
    payment_status,
    shipping_address,
    notes,
    updated_at: new Date(),
  };

  try {
    let order = await Order.findOne({ id: req.params.id });

    if (!order) return res.status(404).json({ msg: 'Order not found' });

    order = await Order.findOneAndUpdate(
      { id: req.params.id },
      { $set: orderFields },
      { new: true }
    );

    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/orders/:id
// @desc    Delete an order
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const order = await Order.findOne({ id: req.params.id });

    if (!order) return res.status(404).json({ msg: 'Order not found' });

    await Order.findOneAndDelete({ id: req.params.id });

    res.json({ msg: 'Order removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/orders/seed
// @desc    Seed the database with initial order data
// @access  Public (for development only)
router.post('/seed', async (req, res) => {
  try {
    await Order.deleteMany({}); // Clear existing orders

    const ordersToInsert = mockOrders.map(o => ({
      ...o,
      created_at: new Date(o.created_at),
      updated_at: new Date(o.updated_at),
    }));

    const insertedOrders = await Order.insertMany(ordersToInsert);
    res.status(201).json({ message: `${insertedOrders.length} orders seeded successfully!`, orders: insertedOrders });
  } catch (err) {
    console.error('Error seeding orders:', err.message);
    res.status(500).send('Server Error during seeding');
  }
});

module.exports = router;