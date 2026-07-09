const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateQuantity,
  removeItem,
  clearCart,
} = require("../controllers/cartController");

router.post("/", addToCart);

router.get("/:user", getCart);

// تحديث كمية منتج
router.patch("/:user/:productId", updateQuantity);

// حذف منتج
router.delete("/:user/:productId", removeItem);

// تفريغ السلة
router.delete("/:user", clearCart);

module.exports = router;