// src/components/products/ProductCard.js
import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {

  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    navigate("/cart");
  };

  const openProduct = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div style={styles.card} onClick={openProduct}>
      <img
        src={product.image}
        alt={product.name}
        style={styles.image}
      />

      <h2 style={styles.name}>{product.name}</h2>

      <p style={styles.price}>₹{product.price}</p>

      <div style={styles.buttonContainer}>
        <button style={styles.cartBtn} onClick={handleAddToCart}>
          Add to Cart
        </button>

        <button style={styles.buyBtn} onClick={handleBuyNow}>
          Buy Now
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    textAlign: "center",
    background: "#fff",
    transition: "0.3s",
    cursor: "pointer"
  },

  image: {
    width: "100%",
    height: "170px",
    objectFit: "cover",
    marginBottom: "10px",
    borderRadius: "6px",
  },

  name: {
    fontSize: "18px",
    marginBottom: "6px",
  },

  price: {
    fontSize: "16px",
    color: "#444",
    marginBottom: "10px",
    fontWeight: "bold",
  },

  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },

  cartBtn: {
    background: "#ff9800",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    cursor: "pointer",
    borderRadius: "5px",
  },

  buyBtn: {
    background: "#28a745",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    cursor: "pointer",
    borderRadius: "5px",
  },
};

export default ProductCard;