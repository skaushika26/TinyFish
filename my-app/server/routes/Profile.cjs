const router = require("express").Router();
const multer = require("multer");  // ← IMPORTANT: Add this line!
const path = require("path");
const fs = require("fs");
const auth = require("../middleware/auth.cjs");
const Profile = require("../models/Profile.cjs");

// Create uploads directory if it doesn't exist
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("Created uploads directory:", uploadDir);
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    console.log("Saving file to:", uploadDir);
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    const filename = uniqueSuffix + ext;
    console.log("Generated filename:", filename);
    cb(null, filename);
  }
});

// File filter for videos
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'];
  if (allowedTypes.includes(file.mimetype)) {
    console.log("File type accepted:", file.mimetype);
    cb(null, true);
  } else {
    console.log("File type rejected:", file.mimetype);
    cb(new Error('Only video files are allowed'), false);
  }
};

const upload = multer({ 
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

// ============================================
// IMPORTANT: Specific routes MUST come before dynamic routes
// ============================================

// GET STATS FOR DASHBOARD (SPECIFIC ROUTE - MUST COME FIRST)
router.get("/stats", auth, async (req, res) => {
  try {
    console.log("Fetching stats for user:", req.userId);
    const profiles = await Profile.find({ userId: req.userId }).sort({ createdAt: -1 });
    const totalViews = profiles.reduce((sum, p) => sum + (p.views || 0), 0);
    res.json({ 
      totalViews, 
      profileCount: profiles.length, 
      userProfiles: profiles 
    });
  } catch (err) {
    console.error("Get stats error:", err);
    res.status(500).json({ error: err.message });
  }
});

// CREATE PROFILE
router.post("/create", auth, upload.single("video"), async (req, res) => {
  try {
    console.log("Creating profile for user:", req.userId);
    console.log("Body:", req.body);
    console.log("File:", req.file);

    const { name, email, github, linkedin, bio, skills } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required" });
    }

    // Check if profile already exists
    const existingProfile = await Profile.findOne({ userId: req.userId });
    if (existingProfile) {
      return res.status(400).json({ error: "You already have a profile" });
    }

    // Create profile
    const profile = await Profile.create({
      userId: req.userId,
      name,
      email,
      github: github || "",
      linkedin: linkedin || "",
      bio: bio || "",
      skills: skills || "",
      videoUrl: req.file ? `http://172.28.110.8:5000/uploads/${req.file.filename}` : null
    });

    console.log("Profile created:", profile._id);

    res.json({ 
      success: true, 
      id: profile._id,
      message: "Profile created successfully!" 
    });

  } catch (err) {
    console.error("Create profile error:", err);
    res.status(500).json({ error: err.message });
  }
});

// TRACK VIEW
router.post("/track/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Tracking view for profile:", id);
    
    const profile = await Profile.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });
    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }
    
    res.json({ success: true, views: profile.views });
  } catch (err) {
    console.error("Track view error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET PROFILE BY ID (DYNAMIC ROUTE - MUST COME LAST)
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Fetching profile with ID:", id);
    
    // Check if it's a valid ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: "Invalid profile ID format" });
    }
    
    const profile = await Profile.findById(id);
    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }
    
    res.json(profile);
  } catch (err) {
    console.error("Get profile error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;