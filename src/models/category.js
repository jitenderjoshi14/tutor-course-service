const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // e.g. "Programming"
  description: { type: String }, // optional category description
  createdAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }, // control active/inactive status if needed
  thumbnail: {type: String}
});

module.exports = mongoose.model('Category', CategorySchema);
