// const mongoose = require('mongoose');

// const portfolioSchema = new mongoose.Schema({
//   user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   title: String,
//   description: String,
//   images: [String],
//   files: [String],
// });

// module.exports = mongoose.model('Portfolio', portfolioSchema);

// Updated Portfolio model (models/Portfolio.js)
const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: String,
    description: String,
    images: [
      {
        url: {
          type: String,
          required: true,
        },
        originalName: {
          type: String,
          required: true,
        },
      },
    ],
    files: [
      {
        url: {
          type: String,
          required: true,
        },
        originalName: {
          type: String,
          required: true,
        },
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model('Portfolio', portfolioSchema);
