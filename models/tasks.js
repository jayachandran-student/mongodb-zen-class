const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  topic_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic' },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  submitted: Boolean,
  date: Date
});

module.exports = mongoose.model('Task', taskSchema);
