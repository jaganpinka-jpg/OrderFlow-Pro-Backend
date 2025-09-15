const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const { mockCategories } = require('../utils/backendMockData'); // Import mock data

// @route   GET /api/categories
// @desc    Get all categories
// @access  Public
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/categories
// @desc    Add a new category
// @access  Public
router.post('/', async (req, res) => {
  const { id, name, description } = req.body;

  try {
    const newCategory = new Category({
      id,
      name,
      description,
      created_at: new Date(),
      updated_at: new Date(),
    });

    const category = await newCategory.save();
    res.status(201).json(category);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/categories/:id
// @desc    Update a category
// @access  Public
router.put('/:id', async (req, res) => {
  const { name, description } = req.body;

  const categoryFields = {
    name,
    description,
    updated_at: new Date(),
  };

  try {
    let category = await Category.findOne({ id: req.params.id });

    if (!category) return res.status(404).json({ msg: 'Category not found' });

    category = await Category.findOneAndUpdate(
      { id: req.params.id },
      { $set: categoryFields },
      { new: true }
    );

    res.json(category);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/categories/:id
// @desc    Delete a category
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const category = await Category.findOne({ id: req.params.id });

    if (!category) return res.status(404).json({ msg: 'Category not found' });

    await Category.findOneAndDelete({ id: req.params.id });

    res.json({ msg: 'Category removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/categories/seed
// @desc    Seed the database with initial category data
// @access  Public (for development only)
router.post('/seed', async (req, res) => {
  try {
    await Category.deleteMany({}); // Clear existing categories

    const categoriesToInsert = mockCategories.map(c => ({
      ...c,
      created_at: new Date(c.created_at),
      // Removed: updated_at: new Date(c.updated_at), // Let Mongoose's default and pre-save hook handle this
    }));

    const insertedCategories = await Category.insertMany(categoriesToInsert);
    res.status(201).json({ message: `${insertedCategories.length} categories seeded successfully!`, categories: insertedCategories });
  } catch (err) {
    console.error('Error seeding categories:', err.message);
    res.status(500).send('Server Error during seeding');
  }
});

module.exports = router;