const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* ===========================
   REGISTER USER
   POST /api/auth/register
=========================== */
const registerUser = async (req, res) => {
  try {

    const { name, email, password } = req.body;

    // validate fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // check existing user
    const userExists = await User.findUserByEmail(email);

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await User.createUser(name, email, hashedPassword);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
    });

  } catch (error) {

    console.error("Register Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during registration",
    });

  }
};


/* ===========================
   LOGIN USER
   POST /api/auth/login
=========================== */
const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    // check user
    const user = await User.findUserByEmail(email);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // generate JWT
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {

    console.error("Login Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during login",
    });

  }

};


/* ===========================
   GET USER PROFILE
=========================== */
const getProfile = async (req, res) => {

  try {

    const user = await User.findUserById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {

    console.error("Profile Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });

  }

};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
};