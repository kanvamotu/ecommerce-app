// backend/routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const pool = require("../config/db"); // Postgres pool
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// -------------------- CREATE ORDER --------------------
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, paymentId, totalAmount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const result = await pool.query(
      `INSERT INTO orders (user_id, items, shipping_address, payment_method, payment_id, total_amount)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [
        req.user.id,
        JSON.stringify(items),
        JSON.stringify(shippingAddress),
        paymentMethod,
        paymentId || null,
        totalAmount,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// -------------------- GET ORDERS --------------------
router.get("/", authMiddleware, async (req, res) => {
  try {
    let result;

    if (req.user.role === "admin") {
      // Admin can see all orders
      result = await pool.query("SELECT * FROM orders ORDER BY created_at DESC");
    } else {
      // Normal user sees only their orders
      result = await pool.query(
        "SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC",
        [req.user.id]
      );
    }

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// -------------------- DELETE ORDER --------------------
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const orderId = req.params.id;

    let order;
    if (req.user.role === "admin") {
      order = await pool.query(`SELECT * FROM orders WHERE id = $1`, [orderId]);
    } else {
      order = await pool.query(
        `SELECT * FROM orders WHERE id = $1 AND user_id = $2`,
        [orderId, req.user.id]
      );
    }

    if (order.rows.length === 0) {
      return res.status(404).json({ message: "Order not found or not authorized" });
    }

    await pool.query(`DELETE FROM orders WHERE id = $1`, [orderId]);

    res.json({ message: "Order canceled successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;