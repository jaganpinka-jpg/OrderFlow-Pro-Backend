const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Frontend ID
  invoice_id: { type: String, required: true },
  order_id: { type: String, required: true },
  buyer_id: { type: String, required: true },
  seller_id: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['successful', 'pending', 'failed', 'refunded'], default: 'pending' },
  payment_method: { type: String },
  transaction_id: { type: String },
  payment_date: { type: Date, default: Date.now },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

paymentSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

const Payment = mongoose.model('Payment', paymentSchema);

module.exports = Payment;