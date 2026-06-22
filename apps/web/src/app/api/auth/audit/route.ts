import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { logAudit } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { action, metadata } = await request.json();
  const ip = request.headers.get("x-forwarded-for") || undefined;

  await logAudit(user?.id ?? null, action, metadata ?? {}, ip);

  return NextResponse.json({ success: true });
}
