const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Frontend ID
  order_id: { type: String, required: true },
  buyer_id: { type: String, required: true },
  seller_id: { type: String, required: true },
  invoice_number: { type: String, required: true, unique: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'paid', 'overdue', 'cancelled'], default: 'pending' },
  due_date: { type: Date, required: true },
  paid_date: { type: Date },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

invoiceSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

const Invoice = mongoose.model('Invoice', invoiceSchema);

module.exports = Invoice;