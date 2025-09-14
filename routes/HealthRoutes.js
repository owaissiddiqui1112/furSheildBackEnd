// routes/healthRoutes.js
const express = require("express");
const {
  getHealthRecords,
  addHealthRecord,
  updateHealthRecord,
  deleteHealthRecord,
} = require("../controllers/HealthController");

const router = express.Router();

router.get("/:petId", getHealthRecords);
router.post("/", addHealthRecord);
router.put("/:id", updateHealthRecord);
router.delete("/:id", deleteHealthRecord);

module.exports = router;
