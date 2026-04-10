
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  skills: [String],
  portfolio: String
});

module.exports = mongoose.model('User', UserSchema);
