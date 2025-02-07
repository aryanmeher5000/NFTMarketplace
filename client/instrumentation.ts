import { connectDB } from "./lib/db";

export async function register() {
  console.log("Connecting to DB...");
  await connectDB();
  console.log("Connected...");
}
