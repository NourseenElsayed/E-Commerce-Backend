const express = require("express");

const router = express.Router();

const {
  checkout,
  getOrders,
  getOrder,
  updateOrderStatus,
} = require("../controllers/orderController");

router.post("/checkout", checkout);

router.get("/", getOrders);

router.get("/:id", getOrder);

router.patch("/:id", updateOrderStatus);

module.exports = router;