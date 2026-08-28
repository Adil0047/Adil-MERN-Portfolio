import "dotenv/config";
import app from "./app.js";

const port = Number(process.env.PORT) || 8000;

const server = app.listen(port, () => {
  console.log(`Portfolio API listening on port ${port}`);
});

function shutdown(signal) {
  console.log(`${signal} received; closing server`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
