const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors'); // Import cors

// Load environment variables
dotenv.config();

const app = express();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));

// Middleware
app.use(express.json()); // For parsing application/json
app.use(cors()); // Enable CORS for all routes

// Define Routes
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Product Routes
app.use('/api/products', require('./routes/productRoutes'));
// Profile Routes
app.use('/api/profiles', require('./routes/profileRoutes'));
// Category Routes
app.use('/api/categories', require('./routes/categoryRoutes'));
// Order Routes (NEW)
app.use('/api/orders', require('./routes/orderRoutes'));
// Order Item Routes (NEW)
app.use('/api/order-items', require('./routes/orderItemRoutes'));
// Message Routes (NEW)
app.use('/api/messages', require('./routes/messageRoutes'));
// Invoice Routes (NEW)
app.use('/api/invoices', require('./routes/invoiceRoutes'));
// Payment Routes (NEW)
app.use('/api/payments', require('./routes/paymentRoutes'));
// Promotion Routes (NEW)
app.use('/api/promotions', require('./routes/promotionRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));