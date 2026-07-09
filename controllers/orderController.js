const asyncHandler = require("express-async-handler");
const Order = require("../models/orderModel");
const Cart = require("../models/cartModel");

// Checkout
const checkout = asyncHandler(async (req, res) => {
  const { user } = req.body;

  const cart = await Cart.findOne({ user }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    res.status(400);
    throw new Error("Cart is empty");
  }

  let totalPrice = 0;

  cart.items.forEach((item) => {
    totalPrice += item.product.price * item.quantity;
  });

  const order = await Order.create({
    user,
    items: cart.items.map((item) => ({
      product: item.product._id,
      quantity: item.quantity,
    })),
    totalPrice,
  });

  cart.items = [];
  await cart.save();

  res.status(201).json(order);
});

// Get All Orders
const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate("items.product");
  res.status(200).json(orders);
});

// Get Order By ID
const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate("items.product");

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  res.status(200).json(order);
});

// Update Order Status
const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    {
      status: req.body.status,
    },
    {
      new: true,
    }
  );

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  res.status(200).json(order);
});

module.exports = {
  checkout,
  getOrders,
  getOrder,
  updateOrderStatus,
};