// routes/petRoutes.js
const express = require("express");
const {
  createPet,
  getOwnerPets,
  getPetById,
  updatePet,
  deletePet,
} = require("../controllers/PetController");

const router = express.Router();

router.post("/add", createPet);
router.get("/", getOwnerPets);
router.get("/:id", getPetById);
router.put("/:id", updatePet);
router.delete("/:id", deletePet);

module.exports = router;
