import React from "react";

function About() {
  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <h1>About Our Store</h1>
        <p>Your trusted online shopping destination</p>
      </div>

      {/* About Section */}
      <div style={styles.section}>
        <p>
          Welcome to our E-Commerce Store. We provide high quality products
          at affordable prices. Our platform is designed to make online
          shopping simple, fast and secure for everyone.
        </p>

        <p>
          Our goal is to deliver the best shopping experience with a
          user-friendly interface, reliable service, and fast delivery.
        </p>
      </div>

      {/* Features */}
      <div style={styles.features}>

        <div style={styles.card}>
          <h3>Wide Product Range</h3>
          <p>
            Browse thousands of products across different categories
            with competitive pricing.
          </p>
        </div>

        <div style={styles.card}>
          <h3>Secure Payments</h3>
          <p>
            We use secure payment gateways to ensure safe and reliable
            transactions.
          </p>
        </div>

        <div style={styles.card}>
          <h3>Fast Delivery</h3>
          <p>
            Our logistics partners ensure fast and reliable delivery
            across multiple locations.
          </p>
        </div>

      </div>

      {/* Tech Section */}
      <div style={styles.tech}>
        <h2>Technology Used</h2>

        <ul>
          <li>React.js Frontend</li>
          <li>Node.js & Express Backend</li>
          <li>REST APIs</li>
          <li>Modern Web Technologies</li>
        </ul>
      </div>

    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    maxWidth: "1100px",
    margin: "auto",
  },

  header: {
    textAlign: "center",
    marginBottom: "40px",
  },

  section: {
    fontSize: "16px",
    lineHeight: "1.6",
    marginBottom: "40px",
    textAlign: "center",
  },

  features: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    marginBottom: "40px",
    flexWrap: "wrap",
  },

  card: {
    flex: "1",
    minWidth: "250px",
    background: "#f5f5f5",
    padding: "20px",
    borderRadius: "8px",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  tech: {
    textAlign: "center",
  },
};

export default About;