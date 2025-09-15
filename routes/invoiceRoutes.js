const express = require('express');
const router = express.Router();
const Invoice = require('../models/Invoice');
const { mockInvoices } = require('../utils/backendMockData');

// @route   GET /api/invoices
// @desc    Get all invoices
// @access  Public
router.get('/', async (req, res) => {
  try {
    const invoices = await Invoice.find();
    res.json(invoices);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/invoices
// @desc    Add a new invoice
// @access  Public
router.post('/', async (req, res) => {
  const { id, order_id, buyer_id, seller_id, invoice_number, amount, status, due_date, paid_date } = req.body;

  try {
    const newInvoice = new Invoice({
      id,
      order_id,
      buyer_id,
      seller_id,
      invoice_number,
      amount,
      status,
      due_date: new Date(due_date),
      paid_date: paid_date ? new Date(paid_date) : undefined,
      created_at: new Date(),
      updated_at: new Date(),
    });

    const invoice = await newInvoice.save();
    res.status(201).json(invoice);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/invoices/:id
// @desc    Update an invoice
// @access  Public
router.put('/:id', async (req, res) => {
  const { order_id, buyer_id, seller_id, invoice_number, amount, status, due_date, paid_date } = req.body;

  const invoiceFields = {
    order_id,
    buyer_id,
    seller_id,
    invoice_number,
    amount,
    status,
    due_date: new Date(due_date),
    paid_date: paid_date ? new Date(paid_date) : undefined,
    updated_at: new Date(),
  };

  try {
    let invoice = await Invoice.findOne({ id: req.params.id });

    if (!invoice) return res.status(404).json({ msg: 'Invoice not found' });

    invoice = await Invoice.findOneAndUpdate(
      { id: req.params.id },
      { $set: invoiceFields },
      { new: true }
    );

    res.json(invoice);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/invoices/:id
// @desc    Delete an invoice
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const invoice = await Invoice.findOne({ id: req.params.id });

    if (!invoice) return res.status(404).json({ msg: 'Invoice not found' });

    await Invoice.findOneAndDelete({ id: req.params.id });

    res.json({ msg: 'Invoice removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/invoices/seed
// @desc    Seed the database with initial invoice data
// @access  Public (for development only)
router.post('/seed', async (req, res) => {
  try {
    await Invoice.deleteMany({}); // Clear existing invoices

    const invoicesToInsert = mockInvoices.map(i => ({
      ...i,
      due_date: new Date(i.due_date),
      paid_date: i.paid_date ? new Date(i.paid_date) : undefined,
      created_at: new Date(i.created_at),
      updated_at: new Date(i.updated_at),
    }));

    const insertedInvoices = await Invoice.insertMany(invoicesToInsert);
    res.status(201).json({ message: `${insertedInvoices.length} invoices seeded successfully!`, invoices: insertedInvoices });
  } catch (err) {
    console.error('Error seeding invoices:', err.message);
    res.status(500).send('Server Error during seeding');
  }
});

module.exports = router;