const Appointment = require("../models/Appointment");

const getAppointments = async (req, res) => {
  try {
    const appts = await Appointment.find({ owner_id: req.user.id });
    res.json(appts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const bookAppointment = async (req, res) => {
  try {
    const appt = new Appointment({ ...req.body, owner_id: req.user.id });
    await appt.save();
    res.status(201).json(appt);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateAppointment = async (req, res) => {
  try {
    const appt = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(appt);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Appointment canceled" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAppointments,
  bookAppointment,
  updateAppointment,
  cancelAppointment
};
