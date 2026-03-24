const mongoose = require('mongoose');

const MoodSchema = new mongoose.Schema({
  studentEmail: { type: String },
  mood:         { type: String },
  stress:       { type: Number },
  note:         { type: String },
  date:         { type: Date, default: Date.now },
});

module.exports = mongoose.model('Mood', MoodSchema);