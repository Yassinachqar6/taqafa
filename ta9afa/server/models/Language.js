const mongoose = require('mongoose');

const LanguageSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  isRTL: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('Language', LanguageSchema);