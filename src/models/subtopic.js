const mongoose = require('mongoose');
const MediaSchema = require('./media');

const SubtopicSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  media: [MediaSchema]
});

module.exports = SubtopicSchema;
