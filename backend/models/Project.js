
const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  scriptId: String,
  ownerId: String,
  rolesNeeded: [String],
  applicants: [String],
  status: String
});

module.exports = mongoose.model('Project', ProjectSchema);
