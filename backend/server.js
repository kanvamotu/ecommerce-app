const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");
const bcrypt = require("bcryptjs");
const pool = require("./config/db"); // your PostgreSQL pool
const { errorHandler } = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

app.set("io", io);

// ----------------- SOCKET EVENTS -----------------
io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("chatMessage", (msg) => {
    io.emit("chatMessage", msg);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

// ----------------- MIDDLEWARE -----------------
app.use(cors());
app.use(express.json());

// ----------------- ROUTES -----------------
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

app.use("/api/payments", paymentRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("E-Commerce API Running...");
});

app.use(errorHandler);

// ----------------- SEED ADMIN -----------------
async function createAdmin() {
  try {
    // Check if admin exists
    const res = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      ["pranjalsingh2609@gmail.com"]
    );

    if (res.rows.length > 0) {
      console.log("Admin user already exists");
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash("12345678", 10);

    // Insert admin
    await pool.query(
      `INSERT INTO users (name, email, password, role, created_at, updated_at)
       VALUES ($1, $2, $3, $4, NOW(), NOW())`,
      ["Pranjal Singh", "pranjalsingh2609@gmail.com", hashedPassword, "admin"]
    );

    console.log("Admin user created successfully!");
  } catch (err) {
    console.error("Error creating admin:", err);
  }
}

// Call seed admin after DB connection
createAdmin();

// ----------------- SERVER -----------------
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});