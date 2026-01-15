const jwt = require("jsonwebtoken");
const User = require("../model/User");

exports.authMiddleware = async (req, res, next) => {
  // Check both header and Authorization header (case-insensitive)
  const authHeader = req.header("Authorization") || req.header("authorization") || req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Access Denied, Token Missing" });
  }

  const token = authHeader.split(" ")[1]; // Extract token after "Bearer"

  if (!token) {
    return res.status(401).json({ error: "Access Denied, Token Missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) return res.status(404).json({ error: "User not found" });

    // If the password was changed after the token was issued, reject the token
    if (user.passwordChangedAt && decoded.iat * 1000 < user.passwordChangedAt.getTime()) {
      return res.status(401).json({ error: "Token expired due to password change. Please log in again." });
    }

    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Token expired. Please log in again." });
    }
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ error: "Invalid Token" });
    }
    console.error("Auth middleware error:", error);
    res.status(401).json({ error: "Authentication failed" });
  }
};


exports.adminMiddleware = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: "Authentication required" });
  }
  
  if (req.user.role !== "admin") {
    return res.status(403).json({ 
      error: "Access Forbidden, Admins Only",
      userRole: req.user.role 
    });
  }
  
  next();
};
