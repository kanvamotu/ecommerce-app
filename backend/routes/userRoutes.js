// backend/routes/userRoutes.js
const express = require("express");
const router = express.Router();

const {
  getUserProfile,
  getAllUsers,
  deleteUser
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Logged-in user profile
router.get("/profile", authMiddleware, getUserProfile);

// Admin routes
router.get("/", authMiddleware, roleMiddleware("admin"), getAllUsers);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteUser);

module.exports = router;