import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {
    // 🔹 Get Authorization header
    const authHeader = req.headers.authorization;
   console.log("Authorization Header:", req.headers.authorization); 

    // ❌ No header
    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    // 🔹 Format: "Bearer <token>"
    const parts = authHeader.split(" ");

    // ❌ Invalid format
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({ message: "Invalid token format" });
    }

    const token = parts[1];

    // ❌ No token after Bearer
    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    }

    // 🔹 Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // console.log("Decoded Token:", decoded);

    // 🔹 Attach user to request
    req.user = decoded;
    // console.log("Authenticated User:", req.user);


    next();
  } catch (error) {
    console.error("Auth Error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

export default authMiddleware;