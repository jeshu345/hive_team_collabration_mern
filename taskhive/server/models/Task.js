const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  deadline: Date,
  status: String, // todo, inProgress, done
  boardId: { type: mongoose.Schema.Types.ObjectId, ref: 'Board' }
});
module.exports = mongoose.model('Task', taskSchema);
