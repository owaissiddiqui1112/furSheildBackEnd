const mongoose = require('mongoose');

const hrSchema = new mongoose.Schema({
  pet: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
  vet: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  visitDate: Date,
  diagnosis: String,
  treatment: String,
  attachments: [String], // scanned reports URLs
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HealthRecord', hrSchema);
