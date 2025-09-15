const mongoose = require('mongoose');
const TopicSchema = require('../models/topic');

const CourseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  creator: { type: mongoose.Schema.Types.ObjectId, required: true },
  createdAt: { type: Date, default: Date.now },
  price: { type: Number, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  summary: { type: String },
  topics: [TopicSchema],
  thumbnail: { type: String, required: false },
  enrolledUsers: [{ type: String }],
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }]
});

module.exports = mongoose.model('Course', CourseSchema);
