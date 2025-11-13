const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  initiateChat,
  getChats,
  sendMessage,
} = require('../controllers/chatController');

const router = express.Router();

router.post('/', protect, initiateChat);
router.get('/', protect, getChats);
router.post('/:chatId/messages', protect, sendMessage); // New: Send message via HTTP

module.exports = router;
