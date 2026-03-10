import React from "react";

function PrivacyPolicy() {
  return (
    <div style={styles.page}>

      <div style={styles.container}>

        {/* Header */}
        <div style={styles.header}>
          <h1>Privacy Policy</h1>
          <p>
            We value your privacy and are committed to protecting your
            personal information.
          </p>
        </div>

        {/* Policy Sections */}
        <div style={styles.card}>

          <section style={styles.section}>
            <h2>Information We Collect</h2>
            <p>
              We may collect personal information such as your name, email
              address, shipping address, and payment details when you
              register on our platform or place an order.
            </p>
          </section>

          <section style={styles.section}>
            <h2>How We Use Your Information</h2>
            <ul>
              <li>To process and deliver your orders</li>
              <li>To improve our website and services</li>
              <li>To communicate important updates and offers</li>
              <li>To maintain account security</li>
            </ul>
          </section>

          <section style={styles.section}>
            <h2>Data Protection</h2>
            <p>
              We implement industry-standard security practices to
              safeguard your personal information against unauthorized
              access, misuse, or disclosure.
            </p>
          </section>

          <section style={styles.section}>
            <h2>Third-Party Services</h2>
            <p>
              We may use trusted third-party services such as payment
              gateways and analytics tools to improve functionality and
              service delivery.
            </p>
          </section>

          <section style={styles.section}>
            <h2>Cookies</h2>
            <p>
              Our website uses cookies to enhance user experience,
              remember preferences, and analyze website traffic.
            </p>
          </section>

          <section style={styles.section}>
            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time.
              Updates will always be posted on this page.
            </p>
          </section>

          <section style={styles.section}>
            <h2>Contact Us</h2>
            <p>
              If you have any questions regarding this Privacy Policy,
              please contact us through our Contact page.
            </p>
          </section>

        </div>

      </div>

    </div>
  );
}

const styles = {

  page: {
    background: "#f4f6f9",
    padding: "40px 20px",
    minHeight: "80vh"
  },

  container: {
    maxWidth: "1000px",
    margin: "auto"
  },

  header: {
    textAlign: "center",
    marginBottom: "30px"
  },

  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },

  section: {
    marginBottom: "25px",
    lineHeight: "1.6"
  }

};

export default PrivacyPolicy;