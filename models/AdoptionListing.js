const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
  shelter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  petName: String,
  species: String,
  breed: String,
  age: Number,
  status: { type: String, enum: ['available','pending','adopted'], default: 'available' },
  images: [String],
  description: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AdoptionListing', adoptionSchema);
