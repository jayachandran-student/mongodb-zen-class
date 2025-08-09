const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema({
  topic: String,
  date: Date
});

module.exports = mongoose.model('Topic', topicSchema);
