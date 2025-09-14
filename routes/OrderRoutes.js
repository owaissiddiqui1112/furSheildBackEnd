// routes/orderRoutes.js
const express = require("express");
const {
  getOrders,
  placeOrder,
  updateOrder,
  cancelOrder,
} = require("../controllers/OrderController");

const router = express.Router();

router.get("/", getOrders);
router.post("/", placeOrder);
router.put("/:id", updateOrder);
router.delete("/:id", cancelOrder);

module.exports = router;
