const mongoose = require('mongoose');

const mentorSchema = new mongoose.Schema({
  name: String,
  email: String,
  mentees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

module.exports = mongoose.model('Mentor', mentorSchema);
