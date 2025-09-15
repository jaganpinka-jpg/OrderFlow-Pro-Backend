const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const { mockPayments } = require('../utils/backendMockData');

// @route   GET /api/payments
// @desc    Get all payments
// @access  Public
router.get('/', async (req, res) => {
  try {
    const payments = await Payment.find();
    res.json(payments);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/payments
// @desc    Add a new payment
// @access  Public
router.post('/', async (req, res) => {
  const { id, invoice_id, order_id, buyer_id, seller_id, amount, status, payment_method, transaction_id, payment_date } = req.body;

  try {
    const newPayment = new Payment({
      id,
      invoice_id,
      order_id,
      buyer_id,
      seller_id,
      amount,
      status,
      payment_method,
      transaction_id,
      payment_date: payment_date ? new Date(payment_date) : new Date(),
      created_at: new Date(),
      updated_at: new Date(),
    });

    const payment = await newPayment.save();
    res.status(201).json(payment);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/payments/:id
// @desc    Update a payment
// @access  Public
router.put('/:id', async (req, res) => {
  const { invoice_id, order_id, buyer_id, seller_id, amount, status, payment_method, transaction_id, payment_date } = req.body;

  const paymentFields = {
    invoice_id,
    order_id,
    buyer_id,
    seller_id,
    amount,
    status,
    payment_method,
    transaction_id,
    payment_date: payment_date ? new Date(payment_date) : undefined,
    updated_at: new Date(),
  };

  try {
    let payment = await Payment.findOne({ id: req.params.id });

    if (!payment) return res.status(404).json({ msg: 'Payment not found' });

    payment = await Payment.findOneAndUpdate(
      { id: req.params.id },
      { $set: paymentFields },
      { new: true }
    );

    res.json(payment);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/payments/:id
// @desc    Delete a payment
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const payment = await Payment.findOne({ id: req.params.id });

    if (!payment) return res.status(404).json({ msg: 'Payment not found' });

    await Payment.findOneAndDelete({ id: req.params.id });

    res.json({ msg: 'Payment removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/payments/seed
// @desc    Seed the database with initial payment data
// @access  Public (for development only)
router.post('/seed', async (req, res) => {
  try {
    await Payment.deleteMany({}); // Clear existing payments

    const paymentsToInsert = mockPayments.map(p => ({
      ...p,
      payment_date: new Date(p.payment_date),
      created_at: new Date(p.created_at),
      updated_at: new Date(p.updated_at),
    }));

    const insertedPayments = await Payment.insertMany(paymentsToInsert);
    res.status(201).json({ message: `${insertedPayments.length} payments seeded successfully!`, payments: insertedPayments });
  } catch (err) {
    console.error('Error seeding payments:', err.message);
    res.status(500).send('Server Error during seeding');
  }
});

module.exports = router;