const Pet = require('../models/Pet');

exports.createPet = async (req, res, next) => {
  try {
    const ownerId = req.user._id;
    const data = req.body;
    data.owner = ownerId;
    const pet = new Pet(data);
    await pet.save();
    res.status(201).json(pet);
  } catch (err) { next(err); }
};

exports.getOwnerPets = async (req, res, next) => {
  try {
    const ownerId = req.user._id;
    const pets = await Pet.find({ owner: ownerId });
    res.json(pets);
  } catch (err) { next(err); }
};

exports.getPetById = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if(!pet) return res.status(404).json({ message: 'Pet not found' });
    res.json(pet);
  } catch (err) { next(err); }
};

exports.updatePet = async (req, res, next) => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(pet);
  } catch (err) { next(err); }
};

exports.deletePet = async (req, res, next) => {
  try {
    await Pet.findByIdAndDelete(req.params.id);
    res.json({ message: 'Pet deleted' });
  } catch (err) { next(err); }
};
