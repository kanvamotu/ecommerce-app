import React, { useContext, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { io } from "socket.io-client";
import { useTranslation } from "react-i18next";

const socket = io("http://localhost:5000"); // adjust for production if needed

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const { i18n } = useTranslation();

  // Admin-only socket alert for new orders
  useEffect(() => {
    const handleNewOrder = (data) => {
      if (user?.role === "admin") {
        alert(data.message); // Replace with toast for better UX
      }
    };

    socket.on("newOrder", handleNewOrder);

    return () => {
      socket.off("newOrder", handleNewOrder);
    };
  }, [user]);

  const changeLanguage = (lang) => i18n.changeLanguage(lang);

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        {/* Logo */}
        <Link to="/" style={styles.brand}>
          My E-Commerce
        </Link>

        {/* Navigation Links */}
        <div style={styles.links}>
          <NavLink
            to="/"
            style={({ isActive }) =>
              isActive ? { ...styles.link, ...styles.active } : styles.link
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cart"
            style={({ isActive }) =>
              isActive ? { ...styles.link, ...styles.active } : styles.link
            }
          >
            Cart
          </NavLink>

          <NavLink
            to="/orders"
            style={({ isActive }) =>
              isActive ? { ...styles.link, ...styles.active } : styles.link
            }
          >
            Orders
          </NavLink>

          {/* Admin link only for admins */}
          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              style={({ isActive }) =>
                isActive ? { ...styles.link, ...styles.active } : styles.link
              }
            >
              Admin
            </NavLink>
          )}

          {/* Profile / Login */}
          {user ? (
            <NavLink
              to="/profile"
              style={({ isActive }) =>
                isActive ? { ...styles.link, ...styles.active } : styles.link
              }
            >
              Profile
            </NavLink>
          ) : (
            <NavLink
              to="/login"
              style={({ isActive }) =>
                isActive ? { ...styles.link, ...styles.active } : styles.link
              }
            >
              Login
            </NavLink>
          )}

          {/* Language Switcher */}
          <div style={styles.langBox}>
            <button style={styles.langBtn} onClick={() => changeLanguage("en")}>
              EN
            </button>
            <button style={styles.langBtn} onClick={() => changeLanguage("hi")}>
              HI
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Inline styles
const styles = {
  navbar: {
    backgroundColor: "#222",
    color: "#fff",
    padding: "10px 0",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  container: {
    width: "90%",
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    color: "#fff",
    fontSize: "20px",
    fontWeight: "bold",
    textDecoration: "none",
  },
  links: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
  },
  active: {
    color: "#ff9900",
    fontWeight: "bold",
  },
  langBox: {
    display: "flex",
    gap: "5px",
    marginLeft: "10px",
  },
  langBtn: {
    padding: "4px 8px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    background: "#ff9900",
    color: "#000",
    fontWeight: "bold",
  },
};

export default Navbar;