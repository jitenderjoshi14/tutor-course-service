const mongoose = require('mongoose');

const MediaSchema = new mongoose.Schema({
  type: { type: String, enum: ['video', 'pdf', 'code'], required: true },
  url: { type: String, required: true },
  filename: { type: String, required: true },
  extension: { type: String, required: true }
});

module.exports = MediaSchema;
