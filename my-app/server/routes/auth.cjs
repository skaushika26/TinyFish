const router = require("express").Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User.cjs");

const JWT_SECRET = "connectfolio-secret-key-2024";

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    console.log("Registration attempt:", { name, email });
    
    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }
    
    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters" });
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already registered" });
    }
    
    // Create user
    const user = new User({
      name,
      email,
      password: password
    });
    
    // Save user (this will trigger the pre-save hook)
    await user.save();
    
    console.log("User created successfully:", user._id);
    
    // Create JWT token
    const token = jwt.sign(
      { userId: user._id, role: user.role }, 
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    
    res.json({ 
      success: true,
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role 
      } 
    });
    
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ 
      error: err.message || "Registration failed" 
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    
    // Check password
    const isValid = await user.comparePassword(password);
    if (!isValid) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    
    // Create token
    const token = jwt.sign(
      { userId: user._id, role: user.role }, 
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    
    res.json({ 
      success: true,
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role 
      } 
    });
    
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GOOGLE AUTH placeholder
router.get("/google", (req, res) => {
  res.json({ message: "Google OAuth coming soon" });
});

module.exports = router;