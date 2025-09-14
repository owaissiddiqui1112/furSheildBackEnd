const AdoptionListing = require("../models/AdoptionListing");

const getAdoptions = async (req, res) => {
  try {
    const listings = await AdoptionListing.find();
    res.json(listings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addAdoption = async (req, res) => {
  try {
    const listing = new AdoptionListing(req.body);
    await listing.save();
    res.status(201).json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateAdoption = async (req, res) => {
  try {
    const listing = await AdoptionListing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteAdoption = async (req, res) => {
  try {
    await AdoptionListing.findByIdAndDelete(req.params.id);
    res.json({ message: "Adoption listing deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAdoptions,
  addAdoption,
  updateAdoption,
  deleteAdoption
};
