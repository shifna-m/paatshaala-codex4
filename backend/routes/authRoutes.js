import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const router = express.Router();

// Admin codes (in production, store these securely)
const ADMIN_CODES = ["admin123", "secure-admin-code"];

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "your-secret-key", {
    expiresIn: "7d"
  });
};

// Register a new user
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    // Create new user
    user = new User({
      name,
      email,
      password,
      role: "user"
    });

    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Register a new admin
router.post("/admin-register", async (req, res) => {
  try {
    const { name, email, password, adminCode } = req.body;

    // Validate input
    if (!name || !email || !password || !adminCode) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    // Verify admin code (Global check for creation permission)
    if (!ADMIN_CODES.includes(adminCode)) {
      return res.status(401).json({ message: "Invalid master admin code" });
    }

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    // Create new admin user
    user = new User({
      name,
      email,
      password,
      role: "admin",
      adminCode // Store their specific admin code for login verification
    });

    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Login user
router.post("/login", async (req, res) => {
  try {
    const { email, password, adminCode } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: "Please provide email and password" });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Check if active
    if (user.isActive === false) {
      return res.status(401).json({ message: "Account deactivated. Please contact support." });
    }

    // Check password
    const isPasswordCorrect = await user.matchPassword(password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Check Admin Code if user is admin
    if (user.role === 'admin') {
      if (!adminCode || user.adminCode !== adminCode) {
        return res.status(401).json({ message: "Invalid Admin Code" });
      }
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
