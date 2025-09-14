// routes/appointmentRoutes.js
const express = require("express");
const {
  getAppointments,
  bookAppointment,
  updateAppointment,
  cancelAppointment,
} = require("../controllers/AppointmentController");

const router = express.Router();

router.get("/", getAppointments);
router.post("/", bookAppointment);
router.put("/:id", updateAppointment);
router.delete("/:id", cancelAppointment);

module.exports = router;
