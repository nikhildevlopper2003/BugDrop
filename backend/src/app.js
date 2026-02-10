const express = require("express");
const authRoutes = require("./routes/auth.routes");
const bugRoutes = require("./routes/bug.routes");
const app = express();
const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const userRoutes = require("./routes/user.routes");

console.log("🔥 THIS app.js IS RUNNING 🔥");

// Health check
app.get("/", (req, res) => {
  res.json({ message: "BugDrop API is running 🚀" });
});

// Auth routes
app.use("/api/auth", authRoutes);

app.use("/api/bugs", bugRoutes);

app.use("/api/users", userRoutes);


module.exports = app;
