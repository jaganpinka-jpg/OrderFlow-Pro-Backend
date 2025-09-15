const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const mongoose = require('mongoose'); // Import mongoose to use ObjectId

// Import mock data from the backend's own mockData file
const { mockProducts } = require('../utils/backendMockData'); // Corrected path

// @route   GET /api/products
// @desc    Get all products
// @access  Public (for now)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/products
// @desc    Add a new product
// @access  Public (for now)
router.post('/', async (req, res) => {
  const { seller_id, name, description, price, sku, stock_quantity, min_stock_level, image_url, status, industry, categories_list, features, specifications, additional_images } = req.body;

  try {
    const newProduct = new Product({
      seller_id,
      name,
      description,
      price,
      sku,
      stock_quantity,
      min_stock_level,
      image_url,
      status,
      industry,
      categories_list,
      features,
      specifications,
      additional_images,
      created_at: new Date(),
      updated_at: new Date(),
    });

    const product = await newProduct.save();
    res.status(201).json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/products/:id
// @desc    Update a product
// @access  Public (for now)
router.put('/:id', async (req, res) => {
  const { name, description, price, sku, stock_quantity, min_stock_level, image_url, status, industry, categories_list, features, specifications, additional_images } = req.body;

  // Build product fields object
  const productFields = {
    name,
    description,
    price,
    sku,
    stock_quantity,
    min_stock_level,
    image_url,
    status,
    industry,
    categories_list,
    features,
    specifications,
    additional_images,
    updated_at: new Date(),
  };

  try {
    let product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ msg: 'Product not found' });

    product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: productFields },
      { new: true }
    );

    res.json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product
// @access  Public (for now)
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ msg: 'Product not found' });

    await Product.findByIdAndDelete(req.params.id);

    res.json({ msg: 'Product removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/products/seed
// @desc    Seed the database with initial product data
// @access  Public (for development only)
router.post('/seed', async (req, res) => {
  try {
    // Clear existing products to prevent duplicates on re-seeding
    await Product.deleteMany({});
    
    // Transform mockProducts to match the Mongoose schema if necessary
    const productsToInsert = mockProducts.map(product => ({
      ...product,
      // Mongoose will generate _id if not provided. If you want to keep frontend IDs,
      // you'd map 'id' to '_id' here, but it's generally better to let MongoDB manage _id.
      // For this demo, we'll let MongoDB generate new _ids for seeded data.
      created_at: new Date(product.created_at),
      updated_at: new Date(product.updated_at),
    }));

    const insertedProducts = await Product.insertMany(productsToInsert);
    res.status(201).json({ message: `${insertedProducts.length} products seeded successfully!`, products: insertedProducts });
  } catch (err) {
    console.error('Error seeding products:', err.message);
    res.status(500).send('Server Error during seeding');
  }
});

module.exports = router;