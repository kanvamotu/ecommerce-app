const db = require("../config/db");

/* ==============================
   ADD PRODUCT TO CART
============================== */
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.id; // from authMiddleware
    const { productId, quantity } = req.body;

    const existingItem = await db.query(
      "SELECT * FROM cart WHERE user_id = $1 AND product_id = $2",
      [userId, productId]
    );

    if (existingItem.rows.length > 0) {
      const updatedItem = await db.query(
        "UPDATE cart SET quantity = quantity + $1 WHERE user_id = $2 AND product_id = $3 RETURNING *",
        [quantity, userId, productId]
      );

      return res.status(200).json({
        success: true,
        message: "Cart updated",
        cartItem: updatedItem.rows[0],
      });
    }

    const newItem = await db.query(
      "INSERT INTO cart (user_id, product_id, quantity) VALUES ($1,$2,$3) RETURNING *",
      [userId, productId, quantity]
    );

    res.status(201).json({
      success: true,
      message: "Product added to cart",
      cartItem: newItem.rows[0],
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error adding to cart",
    });
  }
};


/* ==============================
   GET USER CART
============================== */
exports.getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await db.query(
      `SELECT cart.id, cart.quantity,
              products.id AS product_id,
              products.name,
              products.price,
              products.image
       FROM cart
       JOIN products ON cart.product_id = products.id
       WHERE cart.user_id = $1`,
      [userId]
    );

    res.status(200).json({
      success: true,
      cart: cart.rows,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching cart",
    });
  }
};


/* ==============================
   REMOVE ITEM FROM CART
============================== */
exports.removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    const removed = await db.query(
      "DELETE FROM cart WHERE user_id = $1 AND product_id = $2 RETURNING *",
      [userId, productId]
    );

    if (removed.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    res.status(200).json({
      success: true,
      message: "Item removed from cart",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error removing item",
    });
  }
};


/* ==============================
   CLEAR CART
============================== */
exports.clearCart = async (req, res) => {
  try {
    const userId = req.user.id;

    await db.query(
      "DELETE FROM cart WHERE user_id = $1",
      [userId]
    );

    res.status(200).json({
      success: true,
      message: "Cart cleared",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error clearing cart",
    });
  }
};