const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateQuantity,
  removeItem,
  clearCart,
} = require("../controllers/cartController");

// Add product to cart
router.post("/", addToCart);

// Get user's cart
router.get("/:user", getCart);

// Update product quantity
router.put("/:user/:productId", updateQuantity);

// Remove product from cart
router.delete("/:user/:productId", removeItem);

// Clear cart
router.delete("/:user", clearCart);

module.exports = router;