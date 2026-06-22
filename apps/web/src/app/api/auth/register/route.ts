import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { verifyTurnstile } from "@/lib/auth";
import { formatAuthError } from "@/lib/format-auth-error";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, fullName, captchaToken } = body;

    if (!email || !password || !fullName) {
      return NextResponse.json({ error: "Full name, email, and password are required." }, { status: 400 });
    }

    const ip = request.headers.get("x-forwarded-for") || undefined;
    const captchaValid = await verifyTurnstile(captchaToken || "demo-token", ip);
    if (!captchaValid) {
      return NextResponse.json({ error: "CAPTCHA verification failed. Please try again." }, { status: 403 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !anonKey || url.includes("placeholder")) {
      return NextResponse.json(
        { error: "Supabase is not configured in apps/web/.env.local" },
        { status: 500 }
      );
    }

    const origin = request.headers.get("origin") || "http://localhost:3000";

    const supabase = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${origin}/login`,
      },
    });

    if (error) {
      console.error("Supabase signUp error:", error);
      return NextResponse.json({ error: formatAuthError(error) }, { status: 400 });
    }

    if (!data.user) {
      return NextResponse.json({ error: "Registration failed. No user was created." }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: data.session
        ? "Account created successfully."
        : "Account created. Check your email to verify before logging in.",
      needsEmailConfirmation: !data.session,
    });
  } catch (err) {
    console.error("Register API error:", err);
    return NextResponse.json({ error: formatAuthError(err) }, { status: 500 });
  }
}
