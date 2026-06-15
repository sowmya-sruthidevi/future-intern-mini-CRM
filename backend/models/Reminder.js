const mongoose = require('mongoose');
const reminderSchema = new mongoose.Schema({
  lead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', required: true, index: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, maxlength: 240 },
  dueAt: { type: Date, required: true, index: true },
  done: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model('Reminder', reminderSchema);
