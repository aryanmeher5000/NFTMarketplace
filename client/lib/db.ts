import mongoose from "mongoose";

export async function connectDB() {
  const MONGO_URI = process.env.NEXT_PUBLIC_MONGO_DB_URI || "";

  if (!MONGO_URI) throw new Error("Please define the NEXT_PUBLIC_MONGO_DB_URI environment variable");

  try {
    await mongoose.connect(MONGO_URI);
  } catch (err) {
    console.log(err);
    throw new Error("Failed to connect to DB!");
  }
}
