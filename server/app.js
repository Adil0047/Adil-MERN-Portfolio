import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { connectDatabase } from "./config/db.js";
import { errorHandler, notFound } from "./middleware/error.js";
import { blockMongoOperators } from "./middleware/validate.js";
import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

const app = express();
let databasePromise;

app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));

const configuredOrigins = (process.env.CLIENT_URLS || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);
const developmentOrigins = process.env.NODE_ENV === "production"
  ? []
  : ["http://localhost:5173", "http://127.0.0.1:5173"];
const allowedOrigins = new Set([...configuredOrigins, ...developmentOrigins]);

function requestOrigin(request) {
  const protocol = (request.get("x-forwarded-proto") || request.protocol)
    .split(",")[0]
    .trim();
  const host = (request.get("x-forwarded-host") || request.get("host") || "")
    .split(",")[0]
    .trim();
  return host ? `${protocol}://${host}`.replace(/\/$/, "") : "";
}

app.use(cors((request, callback) => {
  const origin = request.get("origin")?.replace(/\/$/, "");
  const isAllowed = !origin
    || origin === requestOrigin(request)
    || allowedOrigins.has(origin);

  if (!isAllowed) {
    return callback(Object.assign(new Error("Origin not allowed by CORS"), { status: 403 }));
  }

  return callback(null, {
    origin: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    maxAge: 86400,
  });
}));
app.use(express.json({ limit: "32kb" }));
app.use(express.urlencoded({ extended: false, limit: "32kb" }));
app.use(blockMongoOperators);
app.use((request, response, next) => {
  response.setHeader("Cache-Control", "no-store");
  next();
});

app.get("/api/health", (request, response) => response.json({ status: "ok" }));

app.use(async (request, response, next) => {
  if (!databasePromise) databasePromise = connectDatabase();
  try {
    await databasePromise;
    next();
  } catch (error) {
    databasePromise = undefined;
    next(error);
  }
});

app.use(
  "/api/auth",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: "draft-8", legacyHeaders: false }),
  authRoutes,
);
app.use(
  "/api/contact",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: "draft-8", legacyHeaders: false }),
  contactRoutes,
);
app.use("/api/projects", projectRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
