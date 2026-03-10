const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
  getRelatedProducts,
  createProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// Get all products
router.get("/", getProducts);

// Get single product
router.get("/:id", getProductById);

// Get related products
router.get("/related/:id", getRelatedProducts);

// Add new product (Admin only)
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createProduct
);

// Update product (Admin only)
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateProduct
);

// Delete product (Admin only)
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteProduct
);

module.exports = router;