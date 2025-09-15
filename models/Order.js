const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Frontend ID
  buyer_id: { type: String, required: true },
  seller_id: { type: String, required: true },
  order_number: { type: String, required: true, unique: true },
  status: { type: String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
  total_amount: { type: Number, required: true },
  payment_status: { type: String, enum: ['pending', 'paid', 'failed', 'cancelled'], default: 'pending' }, // Added 'cancelled'
  shipping_address: { type: String, required: true },
  notes: { type: String },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

// Update 'updated_at' timestamp on save
orderSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;