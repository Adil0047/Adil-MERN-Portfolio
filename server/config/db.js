import mongoose from "mongoose";

const cache = globalThis.__portfolioMongooseCache || {
  connection: null,
  promise: null,
};

globalThis.__portfolioMongooseCache = cache;

export async function connectDatabase() {
  if (cache.connection && mongoose.connection.readyState === 1) {
    return cache.connection;
  }

  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) throw new Error("MONGODB_URI is required");

  if (!cache.promise) {
    mongoose.set("strictQuery", true);
    cache.promise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
      maxPoolSize: 10,
    }).then(() => mongoose.connection);
  }

  try {
    cache.connection = await cache.promise;
    return cache.connection;
  } catch (error) {
    cache.promise = null;
    throw error;
  }
}
