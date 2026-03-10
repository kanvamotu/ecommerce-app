import React, { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || "Failed to fetch orders");
        }

        const data = await response.json();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const calculateTotal = (items) =>
    items.reduce((total, item) => total + item.price * item.quantity, 0);

  // Cancel order handler
  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to cancel order");
      }

      // Remove canceled order from state
      setOrders((prev) => prev.filter((order) => order.id !== orderId));
      alert("Order canceled successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading)
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading...</h2>;
  if (error)
    return (
      <h2 style={{ textAlign: "center", color: "red", marginTop: "50px" }}>
        {error}
      </h2>
    );

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>My Orders</h1>

      {orders.length === 0 ? (
        <p style={{ textAlign: "center", color: "#555" }}>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={styles.orderCard}>
            <div style={styles.orderHeader}>
              <h3>Order ID: {order.id}</h3>
              <span style={styles.orderDate}>
                {new Date(order.created_at).toLocaleString()}
              </span>
            </div>

            <div style={styles.itemsGrid}>
              {order.items.map((item, index) => (
                <div key={item._id || index} style={styles.itemCard}>
                  <img
                    src={item.image || "https://via.placeholder.com/60"}
                    alt={item.name}
                    style={styles.itemImage}
                  />
                  <div style={styles.itemInfo}>
                    <span style={styles.itemName}>{item.name}</span>
                    <span style={styles.itemQuantity}>
                      ₹{item.price} × {item.quantity}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.totalRow}>
              <strong>Total:</strong> <span>₹{calculateTotal(order.items)}</span>
            </div>

            <div style={{ marginTop: "15px", textAlign: "right" }}>
              <button
                style={styles.cancelBtn}
                onClick={() => handleCancelOrder(order.id)}
              >
                Cancel Order
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px 40px",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  heading: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "32px",
    fontWeight: "700",
    color: "#2563eb",
  },
  orderCard: {
    border: "1px solid #e0e0e0",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "25px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
    backgroundColor: "#fff",
  },
  orderHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },
  orderDate: {
    fontSize: "14px",
    color: "#777",
  },
  itemsGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "15px",
  },
  itemCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    border: "1px solid #f0f0f0",
    borderRadius: "8px",
    padding: "8px 12px",
    backgroundColor: "#fafafa",
    flex: "1 1 200px",
  },
  itemImage: {
    width: "60px",
    height: "60px",
    objectFit: "cover",
    borderRadius: "6px",
    border: "1px solid #ddd",
  },
  itemInfo: {
    display: "flex",
    flexDirection: "column",
  },
  itemName: {
    fontWeight: "500",
    color: "#333",
    marginBottom: "4px",
  },
  itemQuantity: {
    fontSize: "14px",
    color: "#555",
  },
  totalRow: {
    display: "flex",
    justifyContent: "flex-end",
    fontSize: "18px",
    fontWeight: "600",
    color: "#2563eb",
  },
  cancelBtn: {
    padding: "8px 16px",
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default Orders;