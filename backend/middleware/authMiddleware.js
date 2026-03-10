// backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const pool = require("../config/db"); // Postgres pool

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Access denied. No token provided." });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user from DB to get role
    const userResult = await pool.query(
      "SELECT id, role FROM users WHERE id = $1",
      [decoded.id || decoded.userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = {
      id: userResult.rows[0].id,
      role: userResult.rows[0].role
    };

    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;