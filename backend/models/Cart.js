const db = require("../config/db");


// Get cart items for a user
const getCartByUser = async (userId) => {
  const result = await db.query(
    `SELECT cart.id, cart.product_id, cart.quantity,
            products.name, products.price, products.image
     FROM cart
     JOIN products ON cart.product_id = products.id
     WHERE cart.user_id = $1`,
    [userId]
  );

  return result.rows;
};


// Add item to cart
const addToCart = async (userId, productId, quantity) => {
  const result = await db.query(
    `INSERT INTO cart (user_id, product_id, quantity)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [userId, productId, quantity]
  );

  return result.rows[0];
};


// Update cart quantity
const updateCartItem = async (cartId, quantity) => {
  const result = await db.query(
    `UPDATE cart
     SET quantity = $1
     WHERE id = $2
     RETURNING *`,
    [quantity, cartId]
  );

  return result.rows[0];
};


// Remove item from cart
const removeFromCart = async (cartId) => {
  await db.query(
    "DELETE FROM cart WHERE id = $1",
    [cartId]
  );
};


// Clear cart
const clearCart = async (userId) => {
  await db.query(
    "DELETE FROM cart WHERE user_id = $1",
    [userId]
  );
};


module.exports = {
  getCartByUser,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};