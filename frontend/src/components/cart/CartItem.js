// src/components/cart/CartItem.js
import React from "react";
import Button from "../common/Button";

const CartItem = ({ product, onRemove, onQuantityChange }) => {
  return (
    <div style={styles.container}>
      <img src={product.image} alt={product.name} style={styles.image} />
      <div style={styles.details}>
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>
        <div style={styles.actions}>
          <input
            type="number"
            min="1"
            value={product.quantity || 1}
            onChange={(e) =>
              onQuantityChange(product.id, parseInt(e.target.value))
            }
            style={styles.quantityInput}
          />
          <Button
            style={{ backgroundColor: "#e74c3c", marginLeft: "10px" }}
            onClick={() => onRemove(product.id)}
          >
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { display: "flex", marginBottom: "10px", alignItems: "center" },
  image: { width: "100px", height: "100px", objectFit: "cover" },
  details: { marginLeft: "20px", flex: 1 },
  actions: { display: "flex", alignItems: "center", marginTop: "5px" },
  quantityInput: { width: "50px", padding: "5px", borderRadius: "4px", border: "1px solid #ccc" },
};

export default CartItem;