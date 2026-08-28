import "dotenv/config";
import mongoose from "mongoose";
import { connectDatabase } from "../config/db.js";
import Admin from "../models/Admin.js";

async function seedAdmin() {
  const email = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || "";
  const missingSettings = [];

  if (!process.env.MONGODB_URI?.trim()) missingSettings.push("MONGODB_URI");
  if (!email) missingSettings.push("ADMIN_EMAIL");
  if (password.length < 12) missingSettings.push("ADMIN_PASSWORD (minimum 12 characters)");

  if (missingSettings.length) {
    throw new Error(
      `Complete these values in server/.env before seeding: ${missingSettings.join(", ")}`,
    );
  }

  await connectDatabase();
  const passwordHash = await Admin.hashPassword(password);
  await Admin.findOneAndUpdate(
    { email },
    { email, passwordHash },
    { upsert: true, runValidators: true },
  );
  console.log(`Admin account ready for ${email}`);
}

seedAdmin()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
