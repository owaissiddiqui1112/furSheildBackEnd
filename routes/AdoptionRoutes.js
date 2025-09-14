// routes/adoptionRoutes.js
const express = require("express");
const {
  getAdoptions,
  addAdoption,
  updateAdoption,
  deleteAdoption,
} = require("../controllers/AdoptionController");

const router = express.Router();

router.get("/", getAdoptions);
router.post("/", addAdoption);
router.put("/:id", updateAdoption);
router.delete("/:id", deleteAdoption);

module.exports = router;
