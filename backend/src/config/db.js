import mongoose from "mongoose";

export default async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.log("ℹ️ No MONGO_URI provided — running in MEMORY mode.");
    return;
  }
  try {
    await mongoose.connect(uri);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    console.log("⚠️ Falling back to MEMORY mode.");
  }
}

export function isDBReady() {
  return mongoose.connection?.readyState === 1; // 1 = connected
}
