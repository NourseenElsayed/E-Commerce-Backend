const asyncHandler = require("express-async-handler");
const Product = require("../models/productModel");

// Create Product
const createProduct = asyncHandler(async (req, res) => {
const product = await Product.create(req.body);
res.status(201).json(product);
});

// Get All Products (WITH FILTERING + POPULATE)
const getProducts = asyncHandler(async (req, res) => {
const filter = {};

if (req.query.category) {
filter.category = req.query.category;
}

if (req.query.price) {
filter.price = { $lte: req.query.price };
}

const products = await Product.find(filter).populate("category", "name");

res.status(200).json(products);
});

// Get One Product (WITH POPULATE)
const getProduct = asyncHandler(async (req, res) => {
const product = await Product.findById(req.params.id).populate(
"category",
"name"
);

if (!product) {
res.status(404);
throw new Error("Product not found");
}

res.status(200).json(product);
});

// Update Product
const updateProduct = asyncHandler(async (req, res) => {
const product = await Product.findByIdAndUpdate(
req.params.id,
req.body,
{
new: true,
runValidators: true,
}
);

if (!product) {
res.status(404);
throw new Error("Product not found");
}

res.status(200).json(product);
});

// Delete Product
const deleteProduct = asyncHandler(async (req, res) => {
const product = await Product.findByIdAndDelete(req.params.id);

if (!product) {
res.status(404);
throw new Error("Product not found");
}

res.status(200).json({
message: "Product deleted successfully",
});
});

module.exports = {
createProduct,
getProducts,
getProduct,
updateProduct,
deleteProduct,
};
