const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  name: { 
    type: String, 
    required: true,
    trim: true 
  },
  email: { 
    type: String, 
    required: true,
    lowercase: true,
    trim: true 
  },
  github: { 
    type: String, 
    default: "",
    trim: true 
  },
  linkedin: { 
    type: String, 
    default: "",
    trim: true 
  },
  bio: { 
    type: String, 
    default: "",
    maxlength: 500 
  },
  skills: { 
    type: String, 
    default: "",
    trim: true 
  },
  videoUrl: { 
    type: String, 
    default: null 
  },
  views: { 
    type: Number, 
    default: 0 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Index for faster queries
profileSchema.index({ userId: 1 });
profileSchema.index({ email: 1 });

module.exports = mongoose.model("Profile", profileSchema);