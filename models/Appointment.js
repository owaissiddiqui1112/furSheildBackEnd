const mongoose = require('mongoose');

const apptSchema = new mongoose.Schema({
  pet: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vet: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  appointmentTime: Date,
  status: { type: String, enum: ['pending','approved','cancelled','completed'], default: 'pending' },
  reason: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Appointment', apptSchema);
