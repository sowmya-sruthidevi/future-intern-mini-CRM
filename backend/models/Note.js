const mongoose = require('mongoose');
const noteSchema = new mongoose.Schema({
  lead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', required: true, index: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  body: { type: String, required: true, maxlength: 4000 }
}, { timestamps: true });
module.exports = mongoose.model('Note', noteSchema);
