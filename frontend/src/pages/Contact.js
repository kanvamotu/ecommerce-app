import React, { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    console.log(formData);

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        {/* Left Side */}
        <div style={styles.infoSection}>
          <h1>Contact Us</h1>
          <p>
            We'd love to hear from you! If you have any questions about
            products, orders, or services, feel free to contact us.
          </p>

          <div style={styles.infoBox}>
            <h3>Email</h3>
            <p>support@mystore.com</p>
          </div>

          <div style={styles.infoBox}>
            <h3>Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div style={styles.infoBox}>
            <h3>Address</h3>
            <p>Mumbai, Maharashtra, India</p>
          </div>
        </div>

        {/* Right Side Form */}
        <div style={styles.formCard}>
          <h2>Send us a Message</h2>

          <form onSubmit={handleSubmit}>

            <div style={styles.inputGroup}>
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                style={styles.textarea}
              ></textarea>
            </div>

            <button type="submit" style={styles.button}>
              Send Message
            </button>

          </form>
        </div>

      </div>

    </div>
  );
}

const styles = {

  page: {
    padding: "40px",
    background: "#f7f7f7",
    minHeight: "80vh"
  },

  container: {
    maxWidth: "1100px",
    margin: "auto",
    display: "flex",
    gap: "40px",
    flexWrap: "wrap"
  },

  infoSection: {
    flex: "1",
    minWidth: "280px"
  },

  infoBox: {
    marginTop: "20px",
    background: "#fff",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },

  formCard: {
    flex: "1",
    minWidth: "300px",
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },

  inputGroup: {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column"
  },

  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginTop: "5px"
  },

  textarea: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginTop: "5px"
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    width: "100%",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer"
  }

};

export default Contact;