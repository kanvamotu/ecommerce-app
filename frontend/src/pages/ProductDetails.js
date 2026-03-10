import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/products/ProductCard";

const ProductDetails = () => {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {

    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data.product);
      });

    fetch(`http://localhost:5000/api/products/related/${id}`)
      .then(res => res.json())
      .then(data => {
        setRelatedProducts(data.products);
      });

  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>

      <h1>{product.name}</h1>

      <img
        src={product.image}
        alt={product.name}
        style={{ width: "300px" }}
      />

      <p>{product.description}</p>

      <h3>₹{product.price}</h3>

      <h2 style={{ marginTop: "40px" }}>Recommended Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px"
        }}
      >
        {relatedProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

    </div>
  );
};

export default ProductDetails;