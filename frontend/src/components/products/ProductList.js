import React, { useState } from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div>
      {/* Category Buttons */}
      <div style={styles.buttonContainer}>
        {categories.map((cat) => (
          <button
            key={cat}
            style={{
              ...styles.categoryBtn,
              backgroundColor: selectedCategory === cat ? "#764ba2" : "#fff",
              color: selectedCategory === cat ? "#fff" : "#333",
            }}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div style={styles.grid}>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  buttonContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  categoryBtn: {
    padding: "8px 16px",
    border: "1px solid #764ba2",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "0.3s",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
    gap: "25px",
  },
};

export default ProductList;