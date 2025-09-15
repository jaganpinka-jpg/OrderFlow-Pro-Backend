const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Frontend ID
  name: { type: String, required: true, unique: true },
  description: { type: String },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

categorySchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;