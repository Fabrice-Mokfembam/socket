const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Get messages for a specific room
router.get('/:room', async (req, res) => {
  try {
    const messages = await Message.find({ room: req.params.room })
      .sort({ timestamp: 1 })
      .limit(50); // Get last 50 messages
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Save a message (can be called from frontend if needed)
router.post('/', async (req, res) => {
  try {
    const { room, username, message } = req.body;
    const newMessage = new Message({
      room,
      username,
      message
    });
    await newMessage.save();
    res.json(newMessage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

