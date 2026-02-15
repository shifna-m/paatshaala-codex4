import express from "express";
import Order from "../models/Order.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Get all orders (Admin only)
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().populate("userId", "name email").populate("items.productId");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's orders
router.get("/my-orders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).populate("items.productId");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get order by ID
router.get("/:id", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("userId").populate("items.productId");
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    // Check if user is owner or admin
    if (order.userId._id.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ error: "Unauthorized" });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create order
router.post("/", protect, async (req, res) => {
  try {
    const order = new Order({
      userId: req.user._id,
      ...req.body
    });
    await order.save();
    res.status(201).json({ success: true, message: "Order created successfully", order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update order status (Admin only)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate("userId").populate("items.productId");
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ success: true, message: "Order updated successfully", order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Cancel order (Admin only)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled", updatedAt: Date.now() },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ success: true, message: "Order cancelled successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
