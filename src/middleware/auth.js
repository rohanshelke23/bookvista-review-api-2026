import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "bookvista-development-secret";

export function createToken(user) {
  return jwt.sign(
    {
      username: user.username
    },
    JWT_SECRET,
    {
      expiresIn: "2h"
    }
  );
}

export function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({
      message: "Authorization token missing. Login first, then pass Bearer <token>."
    });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch {
    return res.status(403).json({
      message: "Invalid or expired token. Please login again."
    });
  }
}
