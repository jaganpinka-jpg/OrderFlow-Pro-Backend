const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Frontend ID
  order_id: { type: String, required: true },
  product_id: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit_price: { type: Number, required: true },
  total_price: { type: Number, required: true },
  created_at: { type: Date, default: Date.now }, // Added created_at for consistency
  updated_at: { type: Date, default: Date.now }, // Added updated_at for consistency
});

// Update 'updated_at' timestamp on save
orderItemSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

const OrderItem = mongoose.model('OrderItem', orderItemSchema);

module.exports = OrderItem;