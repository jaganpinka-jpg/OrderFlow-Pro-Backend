const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Frontend ID
  email: { type: String, required: true, unique: true },
  full_name: { type: String, required: true },
  company_name: { type: String },
  role: { type: String, enum: ['seller', 'buyer'], required: true },
  phone: { type: String },
  address: { type: String },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  associated_seller_id: { type: String }, // Links a buyer to a specific seller
  status: { type: String, enum: ['active', 'inactive', 'pending'], default: 'active' },
});

// Update 'updated_at' timestamp on save
profileSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

const Profile = mongoose.model('Profile', profileSchema);

module.exports = Profile;