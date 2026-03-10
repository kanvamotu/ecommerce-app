const User = require("../models/User");


// Get logged-in user profile
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findUserById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json(user);

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};


// Get all users (Admin only)
const getAllUsers = async (req, res) => {
  try {

    const db = require("../config/db");

    const result = await db.query(
      "SELECT id, name, email, role FROM users"
    );

    res.json(result.rows);

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};


// Delete user (Admin only)
const deleteUser = async (req, res) => {
  try {

    const db = require("../config/db");

    const { id } = req.params;

    await db.query(
      "DELETE FROM users WHERE id = $1",
      [id]
    );

    res.json({
      message: "User deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};


module.exports = {
  getUserProfile,
  getAllUsers,
  deleteUser
};