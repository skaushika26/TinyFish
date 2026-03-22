const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

// Updated CORS - Allow your IP
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://172.28.110.8:5173",  // Your IP
    "http://172.28.110.8:5000"
  ],
  credentials: true
}));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MongoDB Connection
const mongoURI = process.env.MONGODB_URI;
mongoose.connect(mongoURI)
.then(() => console.log("✅ MongoDB Connected Successfully"))
.catch(err => console.log("❌ MongoDB Connection Error:", err.message));

// Routes
app.use("/api/auth", require("./routes/auth.cjs"));
app.use("/api/profile", require("./routes/Profile.cjs"));
app.use("/api/admin", require("./routes/admin.cjs"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📱 Access from phone: http://172.28.110.8:${PORT}`);
});