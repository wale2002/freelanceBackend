const mongoose = require('mongoose');

const bidSchema = new mongoose.Schema({
  freelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  amount: Number,
  proposal: String,
});

module.exports = mongoose.model('Bid', bidSchema);