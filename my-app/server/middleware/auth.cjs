const jwt = require("jsonwebtoken");

const JWT_SECRET = "connectfolio-secret-key-2024";

module.exports = (req, res, next) => {
  const authHeader = req.header("Authorization");
  
  if (!authHeader) {
    console.log("No Authorization header");
    return res.status(401).json({ error: "Access denied. No token provided." });
  }
  
  const token = authHeader.replace("Bearer ", "");
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log("Token verified for user:", decoded.userId);
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    next();
  } catch (err) {
    console.log("Token verification failed:", err.message);
    return res.status(401).json({ error: "Invalid token." });
  }
};