const asyncHandler = require("express-async-handler");
const Cart = require("../models/cartModel");

// Add Product To Cart
const addToCart = asyncHandler(async (req, res) => {
  const { user, productId, quantity } = req.body;

  let cart = await Cart.findOne({ user });

  if (!cart) {
    cart = new Cart({
      user,
      items: [{ product: productId, quantity }],
    });
  } else {
    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }
  }

  await cart.save();

  res.status(200).json(cart);
});

// Get Cart
const getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({
    user: req.params.user,
  }).populate("items.product");

  if (!cart) {
    res.status(404);
    throw new Error("Cart not found");
  }

  res.status(200).json(cart);
});

// Update Quantity
const updateQuantity = asyncHandler(async (req, res) => {
  const { quantity } = req.body;

  const cart = await Cart.findOne({
    user: req.params.user,
  });

  if (!cart) {
    res.status(404);
    throw new Error("Cart not found");
  }

  const item = cart.items.find(
    (item) => item.product.toString() === req.params.productId
  );

  if (!item) {
    res.status(404);
    throw new Error("Product not found in cart");
  }

  item.quantity = quantity;

  await cart.save();

  res.status(200).json(cart);
});

// Remove Item
const removeItem = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({
    user: req.params.user,
  });

  if (!cart) {
    res.status(404);
    throw new Error("Cart not found");
  }

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== req.params.productId
  );

  await cart.save();

  res.status(200).json(cart);
});

// Clear Cart
const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({
    user: req.params.user,
  });

  if (!cart) {
    res.status(404);
    throw new Error("Cart not found");
  }

  cart.items = [];

  await cart.save();

  res.status(200).json({
    message: "Cart cleared successfully",
    cart,
  });
});

module.exports = {
  addToCart,
  getCart,
  updateQuantity,
  removeItem,
  clearCart,
};