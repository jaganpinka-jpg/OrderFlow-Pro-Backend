const express = require('express');
const router = express.Router();
const Promotion = require('../models/Promotion');
const { mockPromotions } = require('../utils/backendMockData');

// @route   GET /api/promotions
// @desc    Get all promotions
// @access  Public
router.get('/', async (req, res) => {
  try {
    const promotions = await Promotion.find();
    res.json(promotions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/promotions
// @desc    Add a new promotion
// @access  Public
router.post('/', async (req, res) => {
  const { id, seller_id, title, description, discount_type, discount_value, min_order_amount, valid_from, valid_until, target_audience, status, target_buyer_ids } = req.body;

  try {
    const newPromotion = new Promotion({
      id,
      seller_id,
      title,
      description,
      discount_type,
      discount_value,
      min_order_amount,
      valid_from: new Date(valid_from),
      valid_until: new Date(valid_until),
      target_audience, // Now expects an array
      status,
      created_at: new Date(),
      updated_at: new Date(),
      target_buyer_ids, // Include new field
    });

    const promotion = await newPromotion.save();
    res.status(201).json(promotion);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/promotions/:id
// @desc    Update a promotion
// @access  Public
router.put('/:id', async (req, res) => {
  const { seller_id, title, description, discount_type, discount_value, min_order_amount, valid_from, valid_until, target_audience, status, target_buyer_ids } = req.body;

  const promotionFields = {
    seller_id,
    title,
    description,
    discount_type,
    discount_value,
    min_order_amount,
    valid_from: new Date(valid_from),
    valid_until: new Date(valid_until),
    target_audience, // Now expects an array
    status,
    updated_at: new Date(),
    target_buyer_ids, // Include new field
  };

  try {
    let promotion = await Promotion.findOne({ id: req.params.id });

    if (!promotion) return res.status(404).json({ msg: 'Promotion not found' });

    promotion = await Promotion.findOneAndUpdate(
      { id: req.params.id },
      { $set: promotionFields },
      { new: true }
    );

    res.json(promotion);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/promotions/:id
// @desc    Delete a promotion
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const promotion = await Promotion.findOne({ id: req.params.id });

    if (!promotion) return res.status(404).json({ msg: 'Promotion not found' });

    await Promotion.findOneAndDelete({ id: req.params.id });

    res.json({ msg: 'Promotion removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/promotions/seed
// @desc    Seed the database with initial promotion data
// @access  Public (for development only)
router.post('/seed', async (req, res) => {
  try {
    await Promotion.deleteMany({}); // Clear existing promotions

    const promotionsToInsert = mockPromotions.map(p => ({
      ...p,
      valid_from: new Date(p.valid_from),
      valid_until: new Date(p.valid_until),
      created_at: new Date(p.created_at),
      updated_at: new Date(p.updated_at),
      target_audience: Array.isArray(p.target_audience) ? p.target_audience : [p.target_audience], // Ensure it's an array
    }));

    const insertedPromotions = await Promotion.insertMany(promotionsToInsert);
    res.status(201).json({ message: `${insertedPromotions.length} promotions seeded successfully!`, promotions: insertedPromotions });
  } catch (err) {
    console.error('Error seeding promotions:', err.message);
    res.status(500).send('Server Error during seeding');
  }
});

module.exports = router;