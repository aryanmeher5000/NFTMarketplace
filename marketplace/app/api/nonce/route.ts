import { NextResponse } from "next/server";
import { randomBytes } from "crypto";

export async function GET() {
  const nonce = randomBytes(32).toString("hex");

  const response = NextResponse.json({ nonce });
  response.cookies.set("siwe-nonce", nonce, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production", // Only secure in production
    path: "/",
    maxAge: 10 * 60, // 10 minutes in seconds
  });

  // Add CORS headers if needed
  response.headers.set("Access-Control-Allow-Origin", "*");
  response.headers.set("Access-Control-Allow-Methods", "GET");

  return response;
}
