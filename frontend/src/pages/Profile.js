import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Profile() {

  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return (
      <div style={styles.loginBox}>
        <h2>Please Login First</h2>
      </div>
    );
  }

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        <h1 style={styles.title}>My Profile</h1>

        {/* PROFILE CARD */}

        <div style={styles.profileCard}>

          <div style={styles.avatar}>
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 style={styles.name}>{user.name}</h2>
            <p style={styles.email}>{user.email}</p>
          </div>

        </div>


        {/* ACCOUNT DETAILS */}

        <div style={styles.card}>

          <h2 style={styles.sectionTitle}>Account Details</h2>

          <div style={styles.infoRow}>
            <span>Name</span>
            <strong>{user.name}</strong>
          </div>

          <div style={styles.infoRow}>
            <span>Email</span>
            <strong>{user.email}</strong>
          </div>

        </div>


        {/* ORDERS */}

        <div style={styles.card}>

          <h2 style={styles.sectionTitle}>My Orders</h2>

          <div style={styles.ordersEmpty}>
            📦 No orders yet
          </div>

        </div>


        {/* LOGOUT BUTTON */}

        <button onClick={logout} style={styles.logout}>
          Logout
        </button>

      </div>

    </div>
  );
}

const styles = {

  page:{
    background:"#f5f7fb",
    minHeight:"100vh",
    padding:"50px 0"
  },

  container:{
    width:"92%",
    maxWidth:"900px",
    margin:"auto"
  },

  title:{
    marginBottom:"30px",
    fontSize:"32px",
    fontWeight:"700",
    color:"#1f2937"
  },

  profileCard:{
    display:"flex",
    alignItems:"center",
    gap:"20px",
    background:"#fff",
    padding:"25px",
    borderRadius:"12px",
    border:"1px solid #e5e7eb",
    boxShadow:"0 6px 20px rgba(0,0,0,0.05)",
    marginBottom:"25px"
  },

  avatar:{
    width:"70px",
    height:"70px",
    borderRadius:"50%",
    background:"#2563eb",
    color:"#fff",
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    fontSize:"28px",
    fontWeight:"700"
  },

  name:{
    margin:"0",
    fontSize:"20px"
  },

  email:{
    margin:"5px 0 0",
    color:"#6b7280"
  },

  card:{
    background:"#fff",
    padding:"25px",
    borderRadius:"12px",
    border:"1px solid #e5e7eb",
    boxShadow:"0 6px 20px rgba(0,0,0,0.05)",
    marginBottom:"25px"
  },

  sectionTitle:{
    marginBottom:"15px",
    fontWeight:"600"
  },

  infoRow:{
    display:"flex",
    justifyContent:"space-between",
    padding:"10px 0",
    borderBottom:"1px solid #f1f1f1"
  },

  ordersEmpty:{
    padding:"20px",
    textAlign:"center",
    color:"#6b7280"
  },

  logout:{
    padding:"12px 22px",
    background:"#ef4444",
    color:"#fff",
    border:"none",
    borderRadius:"8px",
    cursor:"pointer",
    fontSize:"16px",
    fontWeight:"600"
  },

  loginBox:{
    textAlign:"center",
    marginTop:"100px"
  }

};

export default Profile;