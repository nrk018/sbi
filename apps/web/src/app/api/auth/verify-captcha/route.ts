import { NextRequest, NextResponse } from "next/server";
import { verifyTurnstile } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { token } = await request.json();
  const ip = request.headers.get("x-forwarded-for") || "unknown";

  const valid = await verifyTurnstile(token, ip);
  if (!valid) {
    return NextResponse.json({ error: "Invalid CAPTCHA" }, { status: 403 });
  }

  return NextResponse.json({ success: true });
}
