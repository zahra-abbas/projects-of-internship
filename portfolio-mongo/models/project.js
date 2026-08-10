// This defines the SHAPE of each project document in MongoDB.

const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  tags: [String]
});

module.exports = mongoose.model('Project', projectSchema);