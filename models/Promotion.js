const mongoose = require('mongoose');

const promotionSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Frontend ID
  seller_id: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String },
  discount_type: { type: String, enum: ['percentage', 'fixed_amount'], required: true },
  discount_value: { type: Number, required: true, min: 0 },
  min_order_amount: { type: Number, default: 0, min: 0 },
  valid_from: { type: Date, required: true },
  valid_until: { type: Date, required: true },
  target_audience: [{ type: String, enum: ['all_buyers', 'new_buyers', 'enterprise_clients', 'mid_market_clients', 'small_business_clients', 'specific_buyers'], required: true }], // Changed to array of strings
  status: { type: String, enum: ['active', 'inactive', 'expired'], default: 'active' },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  target_buyer_ids: [{ type: String }], // New field for specific buyers
});

promotionSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

const Promotion = mongoose.model('Promotion', promotionSchema);

module.exports = Promotion;