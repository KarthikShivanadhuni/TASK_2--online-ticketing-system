const express = require("express");
const db = require("../config/db");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// Create a new ticket
router.post("/", async (req, res) => {
  try {
    const { user_id, subject, description } = req.body;

    // Check if all required fields are provided
    if (!user_id || !subject || !description) {
      return res.status(400).json({ message: "user_id, subject, and description are required" });
    }

    // Check if the user exists before creating a ticket
    const [users] = await db.query("SELECT id FROM users WHERE id = ?", [user_id]);

    if (users.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    // Insert the ticket with a default status of 'Open'
    const [result] = await db.query(
      "INSERT INTO tickets (user_id, subject, description, status) VALUES (?, ?, ?, ?)",
      [user_id, subject, description, "Open"]
    );

    res.status(201).json({
      message: "Ticket created successfully",
      ticketId: result.insertId
    });
  } catch (error) {
    console.error("Create ticket error:", error.message);
    res.status(500).json({ message: "Failed to create ticket" });
  }
});

// View tickets
// If user_id is passed as a query, only that user's tickets are shown
// Example: /api/tickets?user_id=1
router.get("/", async (req, res) => {
  try {
    const { user_id } = req.query;

    let query = `
      SELECT tickets.id, tickets.user_id, users.name AS user_name, tickets.subject, tickets.description, tickets.status
      FROM tickets
      INNER JOIN users ON tickets.user_id = users.id
    `;
    let values = [];

    // Filter by user_id only if it was provided
    if (user_id) {
      query += " WHERE tickets.user_id = ?";
      values.push(user_id);
    }

    query += " ORDER BY tickets.id DESC";

    const [tickets] = await db.query(query, values);

    res.json(tickets);
  } catch (error) {
    console.error("View tickets error:", error.message);
    res.status(500).json({ message: "Failed to fetch tickets" });
  }
});

// Update ticket status (Admin only)
router.put("/:id/status", adminMiddleware, async (req, res) => {
  try {
    const ticketId = req.params.id;
    const { status } = req.body;

    // Only allow simple status values
    const allowedStatuses = ["Open", "In Progress", "Closed"];

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status. Use Open, In Progress, or Closed"
      });
    }

    // Update the ticket status
    const [result] = await db.query("UPDATE tickets SET status = ? WHERE id = ?", [
      status,
      ticketId
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    res.json({ message: "Ticket status updated successfully" });
  } catch (error) {
    console.error("Update ticket status error:", error.message);
    res.status(500).json({ message: "Failed to update ticket status" });
  }
});

module.exports = router;
