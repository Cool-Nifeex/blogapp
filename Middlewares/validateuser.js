// MIDDLEWARE - Verify JWT Token (Authentication)
const jwt = require("jsonwebtoken");
const verifyToken = (req, res, next) => {
const dotenv = require('dotenv')
dotenv.config()
     const token = req.headers.cookie.split("")
//   const token = req.cookies.access_token; // Attempt to get the token from cookies

  if (!token) {
    return res.status(401).json({ message: "Access Denied. No token provided." }); // No token found
  }

  try {
    // Verify the token using the same secret key used during signing
    // The 'secret' should be stored securely, e.g., in environment variables
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Replace 'secret' with your actual secret key

    // Add the decoded payload (which includes user ID) to the request object
    // This makes user information available to subsequent route handlers
    req.user = decoded;
    console.log(decoded)
    next(); // Token is valid, proceed to the next middleware or route handler
  } catch (err) {
    // Token is invalid (e.g., expired, tampered)
    return res.status(403).json({ message: "Invalid Token." });
  }
};
module.exports = { verifyToken }