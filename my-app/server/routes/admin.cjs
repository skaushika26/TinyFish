const router = require("express").Router();
const auth = require("../middleware/auth.cjs");
const User = require("../models/User.cjs");
const Profile = require("../models/Profile.cjs");

// GET ALL USERS (Admin only)
router.get("/users", auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    if (currentUser.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }
    
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error("Get users error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET ALL PROFILES (Admin only)
router.get("/profiles", auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    if (currentUser.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }
    
    const profiles = await Profile.find().sort({ views: -1, createdAt: -1 });
    const totalViews = profiles.reduce((sum, p) => sum + (p.views || 0), 0);
    
    res.json({ 
      profiles,
      totalProfiles: profiles.length,
      totalViews
    });
  } catch (err) {
    console.error("Get profiles error:", err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE USER (Admin only)
router.delete("/user/:id", auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    if (currentUser.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }
    
    await User.findByIdAndDelete(req.params.id);
    await Profile.findOneAndDelete({ userId: req.params.id });
    
    res.json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    console.error("Delete user error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;