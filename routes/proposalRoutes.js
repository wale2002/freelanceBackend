const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  generateAIProposal,
  generateAIGreeting,
  generateAIChatResponse,
} = require('../controllers/proposalController');

const router = express.Router();
// New endpoint for greeting
router.get('/greeting', generateAIGreeting);
router.get('/:projectId', protect, generateAIProposal);
router.post('/chat', generateAIChatResponse);
// New endpoint for greeting

module.exports = router;
