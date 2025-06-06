import { NextRequest, NextResponse } from "next/server";
import { SiweMessage } from "siwe";

export async function POST(req: NextRequest) {
  const { message, signature } = await req.json();
  const nonce = req.cookies.get("siwe-nonce")?.value;

  if (!message || !signature || !nonce) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  try {
    // Parse the message string into a SiweMessage object
    const siweMessage = new SiweMessage(message);

    // Verify the signature
    await siweMessage.verify({ signature });

    // Check if nonce matches
    if (siweMessage.nonce !== nonce) return NextResponse.json({ error: "Invalid nonce" }, { status: 401 });

    // Additional validations
    const domain = process.env.NEXT_PUBLIC_DOMAIN || req.headers.get("host") || "";
    if (siweMessage.domain !== domain) return NextResponse.json({ error: "Invalid domain" }, { status: 401 });

    const res = NextResponse.json({
      ok: true,
      address: siweMessage.address,
    });

    // Set session cookie
    res.cookies.set("x-authToken", siweMessage.address, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 24 * 60 * 60, // 24 hours
    });

    // Remove the nonce cookie (one-time use)
    res.cookies.set("siwe-nonce", "", {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0, // Expire immediately
    });

    return res;
  } catch (error) {
    console.error("SIWE verification error:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 400 });
  }
}
