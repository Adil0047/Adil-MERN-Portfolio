import Admin from "../models/Admin.js";
import asyncHandler from "../utils/asyncHandler.js";
import { signToken } from "../utils/token.js";

export const login = asyncHandler(async (request, response) => {
  const email = request.body.email.toLowerCase().trim();
  const admin = await Admin.findOne({ email }).select("+passwordHash");
  const passwordMatches = admin && (await admin.comparePassword(request.body.password));

  if (!passwordMatches) {
    return response.status(401).json({ message: "Invalid email or password" });
  }

  return response.json({
    token: signToken(admin._id.toString()),
    admin: { id: admin._id, email: admin.email },
  });
});
