const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { mockMessages } = require('../utils/backendMockData');

// @route   GET /api/messages
// @desc    Get all messages
// @access  Public
router.get('/', async (req, res) => {
  try {
    const messages = await Message.find();
    res.json(messages);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/messages
// @desc    Add a new message
// @access  Public
router.post('/', async (req, res) => {
  const { id, sender_id, recipient_id, subject, content, date, status, type, deleted_by_sender, deleted_by_recipient, quoted_message_id, quoted_message_content } = req.body;

  try {
    const newMessage = new Message({
      id,
      sender_id,
      recipient_id,
      subject,
      content,
      date: date ? new Date(date) : new Date(),
      status,
      type,
      created_at: new Date(),
      updated_at: new Date(),
      deleted_by_sender: deleted_by_sender || false,
      deleted_by_recipient: deleted_by_recipient || false,
      quoted_message_id,
      quoted_message_content,
    });

    const message = await newMessage.save();
    res.status(201).json(message);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/messages/:id
// @desc    Update a message (including soft delete flags)
// @access  Public
router.put('/:id', async (req, res) => {
  const { sender_id, recipient_id, subject, content, date, status, type, deleted_by_sender, deleted_by_recipient, quoted_message_id, quoted_message_content } = req.body;

  const messageFields = {
    sender_id,
    recipient_id,
    subject,
    content,
    date: date ? new Date(date) : undefined,
    status,
    type,
    updated_at: new Date(),
    deleted_by_sender, // Allow updating this flag
    deleted_by_recipient, // Allow updating this flag
    quoted_message_id,
    quoted_message_content,
  };

  try {
    let message = await Message.findOne({ id: req.params.id });

    if (!message) return res.status(404).json({ msg: 'Message not found' });

    message = await Message.findOneAndUpdate(
      { id: req.params.id },
      { $set: messageFields },
      { new: true }
    );

    res.json(message);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// The DELETE route is removed as we are now performing soft deletes via PUT.
// If a message needs to be permanently deleted, it would be a separate admin action
// or triggered when both deleted_by_sender and deleted_by_recipient are true.

// @route   POST /api/messages/seed
// @desc    Seed the database with initial message data
// @access  Public (for development only)
router.post('/seed', async (req, res) => {
  try {
    await Message.deleteMany({}); // Clear existing messages

    const messagesToInsert = mockMessages.map(m => ({
      ...m,
      date: new Date(m.date),
      created_at: new Date(m.created_at),
      updated_at: new Date(m.updated_at),
      deleted_by_sender: false, // Ensure default values for new fields
      deleted_by_recipient: false, // Ensure default values for new fields
      quoted_message_id: m.quoted_message_id || undefined, // Ensure default values for new fields
      quoted_message_content: m.quoted_message_content || undefined, // Ensure default values for new fields
    }));

    const insertedMessages = await Message.insertMany(messagesToInsert);
    res.status(201).json({ message: `${insertedMessages.length} messages seeded successfully!`, messages: insertedMessages });
  } catch (err) {
    console.error('Error seeding messages:', err.message);
    res.status(500).send('Server Error during seeding');
  }
});

module.exports = router;