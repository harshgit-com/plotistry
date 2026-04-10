
const mongoose = require('mongoose');

const ScriptSchema = new mongoose.Schema({
  title: String,
  description: String,
  genre: String,
  language: String,
  creatorId: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Script', ScriptSchema);
