const HealthRecord = require("../models/HealthRecord");

const getHealthRecords = async (req, res) => {
  try {
    const records = await HealthRecord.find({ pet_id: req.params.petId });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addHealthRecord = async (req, res) => {
  try {
    const record = new HealthRecord(req.body);
    await record.save();
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateHealthRecord = async (req, res) => {
  try {
    const record = await HealthRecord.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteHealthRecord = async (req, res) => {
  try {
    await HealthRecord.findByIdAndDelete(req.params.id);
    res.json({ message: "Record deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getHealthRecords,
  addHealthRecord,
  updateHealthRecord,
  deleteHealthRecord
};
