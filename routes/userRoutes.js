const express = require('express');
const upload = require('../middleware/uploadMiddleware'); // Go up one level to sibling
const { protect } = require('../middleware/authMiddleware');
const {
  getProfile,
  updateProfile,
  uploadPortfolio,
  deletePortfolio,
  getUserProfileById
} = require('../controllers/userController');

const router = express.Router();

router.get('/profile', protect, getProfile);
router.delete('/portfolio/:id', protect, deletePortfolio);
router.get('/:userId/profile', protect, getUserProfileById);
router.put('/profile', protect, updateProfile);
router.post(
  '/portfolio',
  protect,
  upload.fields([
    { name: 'images', maxCount: 5 },
    { name: 'files', maxCount: 2 },
  ]),
  uploadPortfolio,
);

module.exports = router;
