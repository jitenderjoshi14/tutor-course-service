const mongoose = require('mongoose');
const SubtopicSchema = require('./subtopic');

const TopicSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  subtopics: [SubtopicSchema]
});

module.exports = TopicSchema;
