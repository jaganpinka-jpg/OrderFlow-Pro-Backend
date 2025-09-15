const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Frontend ID
  sender_id: { type: String, required: true },
  recipient_id: { type: String, required: true },
  subject: { type: String, required: true },
  content: { type: String, required: true },
  date: { type: Date, default: Date.now },
  status: { type: String, enum: ['read', 'unread', 'archived'], default: 'unread' },
  type: { type: String, enum: ['order', 'product', 'general', 'system'], default: 'general' },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  deleted_by_sender: { type: Boolean, default: false }, // New field for soft delete
  deleted_by_recipient: { type: Boolean, default: false }, // New field for soft delete
  quoted_message_id: { type: String }, // New field for quoting
  quoted_message_content: { type: String }, // New field for quoted content
});

// Update 'updated_at' timestamp on save
messageSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

const Message = mongoose.model('Message', messageSchema);

module.exports = Message;