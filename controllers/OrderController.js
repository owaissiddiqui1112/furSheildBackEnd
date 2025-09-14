const Order = require("../models/Order");

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ owner_id: req.user.id }).populate("items.product_id");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const placeOrder = async (req, res) => {
  try {
    const order = new Order({ ...req.body, owner_id: req.user.id });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const cancelOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order canceled" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getOrders,
  placeOrder,
  updateOrder,
  cancelOrder
};
