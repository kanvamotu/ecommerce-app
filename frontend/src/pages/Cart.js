// src/pages/Cart.js

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CartItem from "../components/cart/CartItem";

function Cart() {

  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleQuantityChange = (id, quantity) => {

    if (quantity < 1) return;

    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity } : item
    );

    updateCart(updatedCart);
  };

  const handleRemove = (id) => {

    const updatedCart = cart.filter((item) => item.id !== id);

    updateCart(updatedCart);
  };

  const calculateTotal = () => {
    return cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        <h1 style={styles.title}>Shopping Cart</h1>

        {cart.length === 0 ? (

          <div style={styles.emptyCart}>

            <h2>Your cart is empty</h2>
            <p>Add some products to start shopping.</p>

            <button
              style={styles.shopBtn}
              onClick={() => navigate("/")}
            >
              Continue Shopping
            </button>

          </div>

        ) : (

          <div style={styles.cartLayout}>

            {/* CART ITEMS */}

            <div style={styles.cartItems}>

              {cart.map((item) => (

                <CartItem
                  key={item.id}
                  product={item}
                  onRemove={handleRemove}
                  onQuantityChange={handleQuantityChange}
                />

              ))}

            </div>


            {/* ORDER SUMMARY */}

            <div style={styles.summary}>

              <h2 style={styles.summaryTitle}>Order Summary</h2>

              <div style={styles.summaryRow}>
                <span>Items</span>
                <span>{cart.length}</span>
              </div>

              <div style={styles.summaryRow}>
                <span>Total Price</span>
                <span style={styles.total}>
                  ₹{calculateTotal()}
                </span>
              </div>

              <button
                style={styles.checkoutBtn}
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}


const styles = {

  page: {
    background: "#f4f6fb",
    minHeight: "100vh",
    padding: "40px 0"
  },

  container: {
    width: "92%",
    maxWidth: "1200px",
    margin: "auto"
  },

  title: {
    fontSize: "30px",
    fontWeight: "600",
    marginBottom: "30px",
    color: "#333"
  },

  cartLayout: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "30px"
  },

  cartItems: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    border: "1px solid #e5e7eb"
  },

  summary: {
    background: "#fff",
    padding: "25px",
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
    height: "fit-content"
  },

  summaryTitle: {
    marginBottom: "20px"
  },

  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
    fontSize: "16px"
  },

  total: {
    fontWeight: "bold",
    color: "#2563eb",
    fontSize: "18px"
  },

  checkoutBtn: {
    marginTop: "20px",
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer"
  },

  emptyCart: {
    textAlign: "center",
    background: "#fff",
    padding: "50px",
    borderRadius: "10px",
    border: "1px solid #e5e7eb"
  },

  shopBtn: {
    marginTop: "20px",
    padding: "12px 20px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }

};

export default Cart;