import React, { useEffect, useState } from "react";
import ProductList from "../components/products/ProductList";
import ProductCardShimmer from "../components/products/ProductCardShimmer";
import { useTranslation } from "react-i18next";

function Home() {

  const { t } = useTranslation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    fetch("http://localhost:5000/api/products", { headers })
      .then((res) => res.json())
      .then((data) => {

        const productsArray = Array.isArray(data)
          ? data
          : data.products || [];

        const formattedProducts = productsArray.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image || "https://via.placeholder.com/200",
          category: item.category || "Uncategorized",
        }));

        setTimeout(() => {
          setProducts(formattedProducts);
          setLoading(false);
        }, 800);

      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });

  }, []);

  return (
    <div style={styles.page}>

      {/* Hero Section */}
      <div style={styles.hero}>

        <h1 style={styles.heroTitle}>
          {t("welcome")}
        </h1>

        <p style={styles.heroSubtitle}>
          {t("Discover the best products at amazing prices")}
        </p>

      </div>

      {/* Product Section */}
      <div style={styles.container}>

        <h2 style={styles.heading}>
          {t("Trending Products")}
        </h2>

        {loading ? (
          <div style={styles.grid}>
            {[...Array(12)].map((_, index) => (
              <ProductCardShimmer key={index} />
            ))}
          </div>
        ) : (
          <ProductList products={products} />
        )}

      </div>

    </div>
  );
}

const styles = {

  page: { background: "#f5f7fb", minHeight: "100vh" },

  hero: {
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    color: "#fff",
    padding: "70px 20px",
    textAlign: "center",
    marginBottom: "40px",
  },

  heroTitle: {
    fontSize: "40px",
    marginBottom: "10px"
  },

  heroSubtitle: {
    fontSize: "18px",
    opacity: "0.9"
  },

  container: {
    width: "95%",
    maxWidth: "1300px",
    margin: "auto"
  },

  heading: {
    fontSize: "26px",
    marginBottom: "25px",
    fontWeight: "600",
    color: "#333"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
    gap: "25px",
  },
};

export default Home;