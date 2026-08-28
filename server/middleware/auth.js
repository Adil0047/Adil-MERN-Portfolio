import Admin from "../models/Admin.js";
import asyncHandler from "../utils/asyncHandler.js";
import { verifyToken } from "../utils/token.js";

export const protect = asyncHandler(async (request, response, next) => {
  const authorization = request.headers.authorization || "";
  if (!authorization.startsWith("Bearer ")) {
    return response.status(401).json({ message: "Authentication required" });
  }

  const payload = verifyToken(authorization.slice(7));
  const admin = await Admin.findById(payload.sub).select("_id email");
  if (!admin) return response.status(401).json({ message: "Admin account not found" });

  request.admin = admin;
  return next();
});
