import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const [shipping, setShipping] = useState({
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const API_URL = process.env.REACT_APP_API_URL; // e.g., http://localhost:5000
  const RAZORPAY_KEY = process.env.REACT_APP_RAZORPAY_KEY; // your Razorpay test/live key

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // Calculate total amount
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Handle shipping form changes
  const handleChange = (e) => {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  };

  // Place order function
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const total = calculateTotal();
    const token = localStorage.getItem("token");

    try {
      // ------------------ CASH ON DELIVERY ------------------
      if (paymentMethod === "COD") {
        const res = await fetch(`${API_URL}/api/orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            items: cart,
            shippingAddress: shipping,
            paymentMethod: "COD",
            totalAmount: total,
          }),
        });

        if (!res.ok) throw new Error("Order failed");

        localStorage.removeItem("cart");
        navigate("/orders");
        return;
      }

      // ------------------ ONLINE PAYMENT (Razorpay) ------------------
      const paymentRes = await fetch(`${API_URL}/api/payments/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total }),
      });

      if (!paymentRes.ok) throw new Error("Payment initialization failed");

      const order = await paymentRes.json();

      const options = {
        key: RAZORPAY_KEY,
        amount: order.amount,
        currency: "INR",
        name: "My Ecommerce Store",
        description: "Order Payment",
        order_id: order.id,
        handler: async function (response) {
          // Create order in backend after successful payment
          await fetch(`${API_URL}/api/orders`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              items: cart,
              shippingAddress: shipping,
              paymentMethod,
              paymentId: response.razorpay_payment_id,
              totalAmount: total,
            }),
          });

          localStorage.removeItem("cart");
          alert("Payment Successful!");
          navigate("/orders");
        },
        theme: { color: "#2563eb" },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ UI ------------------
  if (cart.length === 0) {
    return (
      <div style={styles.page}>
        <div style={styles.emptyCart}>
          <h2>Your cart is empty</h2>
          <button style={styles.shopBtn} onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Checkout</h1>
        <div style={styles.layout}>
          {/* SHIPPING FORM */}
          <form onSubmit={handlePlaceOrder} style={styles.form}>
            <h2 style={styles.sectionTitle}>Shipping Details</h2>
            {error && <p style={styles.error}>{error}</p>}
            <input
              name="address"
              placeholder="Full Address"
              value={shipping.address}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <div style={styles.row}>
              <input
                name="city"
                placeholder="City"
                value={shipping.city}
                onChange={handleChange}
                required
                style={styles.input}
              />
              <input
                name="postalCode"
                placeholder="Postal Code"
                value={shipping.postalCode}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
            <input
              name="country"
              placeholder="Country"
              value={shipping.country}
              onChange={handleChange}
              required
              style={styles.input}
            />

            {/* PAYMENT METHOD */}
            <div style={styles.paymentBox}>
              <h2 style={styles.sectionTitle}>Payment Method</h2>
              {["COD", "CARD", "UPI"].map((method) => (
                <label key={method} style={styles.paymentOption}>
                  <input
                    type="radio"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  {method === "COD" ? "Cash on Delivery" : method + " Payment"}
                </label>
              ))}
            </div>

            <button type="submit" style={styles.orderBtn} disabled={loading}>
              {loading ? "Processing..." : "Place Order"}
            </button>
          </form>

          {/* ORDER SUMMARY */}
          <div style={styles.summary}>
            <h2 style={styles.sectionTitle}>Order Summary</h2>
            {cart.map((item) => (
              <div key={item.id} style={styles.itemRow}>
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <hr style={{ margin: "20px 0" }} />
            <div style={styles.totalRow}>
              <span>Total</span>
              <span style={styles.total}>₹{calculateTotal()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------ STYLES ------------------ */
const styles = {
  page: { background: "#f5f7fb", minHeight: "100vh", padding: "50px 0" },
  container: { width: "92%", maxWidth: "1200px", margin: "auto" },
  title: { fontSize: "32px", marginBottom: "30px", fontWeight: "700" },
  layout: { display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px" },
  form: {
    background: "#fff",
    padding: "35px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  summary: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    height: "fit-content",
  },
  sectionTitle: { marginBottom: "10px" },
  row: { display: "flex", gap: "10px" },
  input: { padding: "12px", borderRadius: "6px", border: "1px solid #ddd", width: "100%" },
  paymentBox: { padding: "15px", border: "1px solid #eee", borderRadius: "8px" },
  paymentOption: { display: "flex", gap: "10px", marginBottom: "10px" },
  orderBtn: { marginTop: "10px", padding: "14px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer" },
  itemRow: { display: "flex", justifyContent: "space-between", marginBottom: "10px" },
  totalRow: { display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "18px" },
  total: { color: "#2563eb" },
  emptyCart: { textAlign: "center", padding: "100px" },
  shopBtn: { marginTop: "20px", padding: "10px 20px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "6px" },
  error: { color: "red" },
};

export default Checkout;