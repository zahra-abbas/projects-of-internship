// This defines the SHAPE of your one "profile" document in MongoDB —
// literally everything that appears in the header, about, skills, and
// contact sections of your portfolio now lives here instead of in the HTML.

const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: String,
  role: String,
  location: String,
  about: String,
  skills: [String],     // list of skill tags, e.g. ["C++", "SQL", "Python"]
  email: String,
  linkedin: String,
  github: String
});

module.exports = mongoose.model('Profile', profileSchema);