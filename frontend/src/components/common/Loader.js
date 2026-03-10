// src/components/common/Loader.js
import React from "react";

const Loader = ({ size = 50, color = "#ff9900" }) => {
  return (
    <div style={overlayStyle}>
      <div style={{ ...spinnerStyle, width: size, height: size, borderColor: `${color} transparent ${color} transparent` }} />
    </div>
  );
};

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(255,255,255,0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

const spinnerStyle = {
  border: "6px solid #ff9900",
  borderRadius: "50%",
  borderTopColor: "transparent",
  borderRightColor: "transparent",
  animation: "spin 1s linear infinite",
};

// Add keyframes via a style tag (safe)
const styleTag = document.createElement("style");
styleTag.innerHTML = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
document.head.appendChild(styleTag);

export default Loader;