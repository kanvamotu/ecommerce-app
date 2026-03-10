// src/components/common/Button.js
import React from "react";

const Button = ({ children, onClick, type = "button", style, disabled = false }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...styles.button,
        ...(disabled ? styles.disabled : {}),
        ...style, // allow custom styles to override defaults
      }}
    >
      {children}
    </button>
  );
};

const styles = {
  button: {
    backgroundColor: "#ff9900",  // primary color
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background-color 0.3s, transform 0.2s",
  },
  disabled: {
    backgroundColor: "#ccc",
    cursor: "not-allowed",
  },
};

export default Button;