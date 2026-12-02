const jwt = require("jsonwebtoken");

function verifyAdmin(req, res, next) {
  try {
    const token = req.cookies.adminToken;

    if (!token) {
      return res.status(401).json({
        message: "Access denied. Please log in as admin.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.adminId = decoded.adminId;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired login. Please log in again.",
    });
  }
}

module.exports = verifyAdmin;
