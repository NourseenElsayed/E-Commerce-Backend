console.log("APP LOADED");

const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());

// Categories
const categoryRoutes = require("./routes/categoryRoutes");
app.use("/api/categories", categoryRoutes);

// Products
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

// Cart
const cartRoutes = require("./routes/cartRoutes");
app.use("/api/cart", cartRoutes);

// Orders
const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders", orderRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("API is working");
});

module.exports = app;