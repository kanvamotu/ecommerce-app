import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function AdminDashboard() {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productSearch, setProductSearch] = useState("");
  const [userSearch, setUserSearch] = useState("");

  // ------------------- FETCH DASHBOARD DATA -------------------
  useEffect(() => {
    const fetchDashboard = async () => {
      if (!token || userRole !== "admin") return;

      try {
        const headers = { Authorization: `Bearer ${token}` };

        const [productsRes, ordersRes, usersRes] = await Promise.all([
          fetch("http://localhost:5000/api/products", { headers }),
          fetch("http://localhost:5000/api/orders", { headers }),
          fetch("http://localhost:5000/api/users", { headers }),
        ]);

        const productsData = await productsRes.json();
        const ordersData = await ordersRes.json();
        const usersData = await usersRes.json();

        setProducts(Array.isArray(productsData.products) ? productsData.products : []);
        setOrders(Array.isArray(ordersData) ? ordersData : []);
        setUsers(Array.isArray(usersData) ? usersData : []);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
        setProducts([]);
        setOrders([]);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

  

    fetchDashboard();
  }, [token, userRole]);

  // ------------------- REDIRECT NON-ADMINS -------------------
  if (!token) return <Navigate to="/login" />;
  if (userRole !== "admin") return <Navigate to="/" />;

  // ------------------- SALES DATA FOR CHART -------------------
  const salesData = orders.map((order, index) => ({
    name: `Order ${index + 1}`,
    value: order.total_amount || 0,
  }));

  // ------------------- DELETE FUNCTIONS -------------------
  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Delete product error:", err);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await fetch(`http://localhost:5000/api/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      console.error("Delete user error:", err);
    }
  };

  // ------------------- FILTERED LISTS -------------------
  const filteredProducts = Array.isArray(products)
    ? products.filter((p) =>
        p.name?.toLowerCase().includes(productSearch.toLowerCase())
      )
    : [];

  const filteredUsers = Array.isArray(users)
    ? users.filter(
        (u) =>
          u.name?.toLowerCase().includes(userSearch.toLowerCase()) ||
          u.email?.toLowerCase().includes(userSearch.toLowerCase())
      )
    : [];

  if (loading) return <h2 style={{ padding: "40px" }}>Loading dashboard...</h2>;

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Admin Dashboard</h1>

      {/* SUMMARY CARDS */}
      <div style={styles.summary}>
        <div style={styles.card}>
          <h3>Total Products</h3>
          <p style={styles.number}>{products.length}</p>
        </div>
        <div style={styles.card}>
          <h3>Total Orders</h3>
          <p style={styles.number}>{orders.length}</p>
        </div>
        <div style={styles.card}>
          <h3>Total Users</h3>
          <p style={styles.number}>{users.length}</p>
        </div>
      </div>

      {/* SALES CHART */}
      <h2 style={styles.subHeading}>Sales Analytics</h2>
      <div style={styles.chartContainer}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#007bff" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* PRODUCTS TABLE */}
      <h2 style={styles.subHeading}>Products</h2>
      <input
        style={styles.search}
        placeholder="Search products..."
        value={productSearch}
        onChange={(e) => setProductSearch(e.target.value)}
      />
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((p) => (
            <tr
              key={p.id}
              style={{ background: p.stock < 5 ? "#fff2f2" : "white" }}
            >
              <td>
                {p.name}
                {p.stock < 5 && <span style={styles.lowStock}>Low Stock</span>}
              </td>
              <td>₹{p.price}</td>
              <td>{p.stock}</td>
              <td>
                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteProduct(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* USERS TABLE */}
      <h2 style={styles.subHeading}>Users</h2>
      <input
        style={styles.search}
        placeholder="Search users..."
        value={userSearch}
        onChange={(e) => setUserSearch(e.target.value)}
      />
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteUser(u.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { padding: "30px", maxWidth: "1200px", margin: "auto", fontFamily: "Segoe UI" },
  heading: { fontSize: "32px", marginBottom: "20px" },
  subHeading: { marginTop: "40px" },
  summary: { display: "flex", gap: "20px", marginBottom: "20px" },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    flex: 1,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  number: { fontSize: "28px", fontWeight: "bold", color: "#007bff" },
  chartContainer: { background: "#fff", padding: "20px", marginTop: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" },
  table: { width: "100%", borderCollapse: "collapse", marginTop: "10px" },
  search: { padding: "8px", marginTop: "10px", width: "100%", border: "1px solid #ccc", borderRadius: "5px" },
  deleteBtn: { background: "#ff4d4f", color: "#fff", border: "none", padding: "6px 10px", borderRadius: "5px", cursor: "pointer" },
  lowStock: { color: "red", fontSize: "12px", marginLeft: "8px", fontWeight: "bold" },
};

export default AdminDashboard;