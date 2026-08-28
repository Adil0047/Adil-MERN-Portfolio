import jwt from "jsonwebtoken";

function jwtSecret() {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret) throw new Error("JWT_SECRET is required");
  if (secret.length < 32) {
    throw new Error("JWT_SECRET must contain at least 32 characters");
  }
  return secret;
}

export function signToken(adminId) {
  return jwt.sign({ sub: adminId, role: "admin" }, jwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || "2h",
    issuer: "adil-naeem-portfolio",
    audience: "portfolio-admin",
  });
}

export function verifyToken(token) {
  return jwt.verify(token, jwtSecret(), {
    issuer: "adil-naeem-portfolio",
    audience: "portfolio-admin",
  });
}
