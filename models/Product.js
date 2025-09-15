const mongoose = require('mongoose');

const productFeatureSchema = new mongoose.Schema({
  description: { type: String, required: true },
}, { _id: false }); // _id: false means Mongoose won't automatically add an _id to subdocuments

const productSpecificationSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
}, { _id: false });

const productSchema = new mongoose.Schema({
  seller_id: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  sku: { type: String, required: true, unique: true },
  stock_quantity: { type: Number, required: true },
  min_stock_level: { type: Number, required: true },
  image_url: { type: String },
  status: { type: String, enum: ['active', 'inactive', 'out_of_stock'], default: 'active' },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  features: [productFeatureSchema],
  specifications: [productSpecificationSchema],
  additional_images: [{ type: String }],
  industry: { type: String },
  categories_list: [{ type: String }],
});

// Update 'updated_at' timestamp on save
productSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

// Check if the model already exists before compiling it
const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

module.exports = Product;