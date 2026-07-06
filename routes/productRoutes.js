const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProduct,
} = require("../controllers/productController");

router.post("/", createProduct);
router.get("/", getProducts);
router.get("/:id", getProduct);

module.exports = router;