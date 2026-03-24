const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name:      { type: String },
  age:       { type: Number },
  course:    { type: String },
  college:   { type: String },
  year:      { type: String },
  email:     { type: String },
  bio:       { type: String },
  interests: { type: [String] },
}, { timestamps: true });

module.exports = mongoose.model('Student', StudentSchema);