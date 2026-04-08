// Load environment variables from the .env file
require("dotenv").config();

const express = require("express");
const path = require("path");
const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const ticketRoutes = require("./routes/ticketRoutes");

const app = express();

// This lets Express read JSON data from request bodies
app.use(express.json());

// This makes the files inside the public folder available in the browser
app.use(express.static(path.join(__dirname, "public")));

// Open the login page when the user visits the home URL
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

// Auth routes: register and login
app.use("/api/auth", authRoutes);

// Ticket routes: create, view, and update ticket status
app.use("/api/tickets", ticketRoutes);

// Basic 404 handler for routes that do not exist
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Basic error handler for unexpected server errors
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(500).json({ message: "Something went wrong on the server" });
});

// Start everything in one function so we can first test the database connection
const startServer = async () => {
  try {
    // Test the MySQL connection
    const connection = await db.getConnection();
    console.log("Connected to MySQL database");
    connection.release();

    // Start the server on the port from .env or use 5000 by default
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

startServer();
