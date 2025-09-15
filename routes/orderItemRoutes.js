const express = require('express');
const router = express.Router();
const OrderItem = require('../models/OrderItem');
const { mockOrderItems } = require('../utils/backendMockData');

// @route   GET /api/order-items
// @desc    Get all order items
// @access  Public
router.get('/', async (req, res) => {
  try {
    const orderItems = await OrderItem.find();
    res.json(orderItems);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/order-items
// @desc    Add a new order item
// @access  Public
router.post('/', async (req, res) => {
  const { id, order_id, product_id, quantity, unit_price, total_price } = req.body;

  try {
    const newOrderItem = new OrderItem({
      id,
      order_id,
      product_id,
      quantity,
      unit_price,
      total_price,
      created_at: new Date(),
      updated_at: new Date(),
    });

    const orderItem = await newOrderItem.save();
    res.status(201).json(orderItem);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/order-items/:id
// @desc    Update an order item
// @access  Public
router.put('/:id', async (req, res) => {
  const { order_id, product_id, quantity, unit_price, total_price } = req.body;

  const orderItemFields = {
    order_id,
    product_id,
    quantity,
    unit_price,
    total_price,
    updated_at: new Date(),
  };

  try {
    let orderItem = await OrderItem.findOne({ id: req.params.id });

    if (!orderItem) return res.status(404).json({ msg: 'OrderItem not found' });

    orderItem = await OrderItem.findOneAndUpdate(
      { id: req.params.id },
      { $set: orderItemFields },
      { new: true }
    );

    res.json(orderItem);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/order-items/:id
// @desc    Delete an order item
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const orderItem = await OrderItem.findOne({ id: req.params.id });

    if (!orderItem) return res.status(404).json({ msg: 'OrderItem not found' });

    await OrderItem.findOneAndDelete({ id: req.params.id });

    res.json({ msg: 'OrderItem removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/order-items/seed
// @desc    Seed the database with initial order item data
// @access  Public (for development only)
router.post('/seed', async (req, res) => {
  try {
    await OrderItem.deleteMany({}); // Clear existing order items

    const orderItemsToInsert = mockOrderItems.map(oi => ({
      ...oi,
      created_at: new Date(oi.created_at || new Date()), // Ensure created_at is a Date object
      updated_at: new Date(oi.updated_at || new Date()), // Ensure updated_at is a Date object
    }));

    const insertedOrderItems = await OrderItem.insertMany(orderItemsToInsert);
    res.status(201).json({ message: `${insertedOrderItems.length} order items seeded successfully!`, orderItems: insertedOrderItems });
  } catch (err) {
    console.error('Error seeding order items:', err.message);
    res.status(500).send('Server Error during seeding');
  }
});

module.exports = router;