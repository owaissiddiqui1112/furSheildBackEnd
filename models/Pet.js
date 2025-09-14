import mongoose from "mongoose";

const petSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  species: { type: String, required: true }, // ✅ Dog, Cat, etc.
  breed: { type: String },
  age: { type: Number },
  gender: { type: String },
  gallery: [String], // image URLs
  createdAt: { type: Date, default: Date.now },
});

const Pet = mongoose.model("Pet", petSchema);
export default Pet;
