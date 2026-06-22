export function validatePassword(password: string): string | null {
  if (password.length < 12) return "Password must be at least 12 characters";
  if (!/[A-Z]/.test(password)) return "Password must contain an uppercase letter";
  if (!/[a-z]/.test(password)) return "Password must contain a lowercase letter";
  if (!/[0-9]/.test(password)) return "Password must contain a number";
  if (!/[^A-Za-z0-9]/.test(password)) return "Password must contain a special character";
  return null;
}

export async function verifyTurnstile(token: string, ip?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Demo mode: accept test tokens when Turnstile not configured
    if (process.env.NODE_ENV === "development" && token === "demo-token") return true;
    console.warn("TURNSTILE_SECRET_KEY not set");
    return process.env.NODE_ENV === "development";
  }

  const formData = new URLSearchParams();
  formData.append("secret", secret);
  formData.append("response", token);
  if (ip) formData.append("remoteip", ip);

  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  return data.success === true;
}

export async function logAudit(
  userId: string | null,
  action: string,
  metadata: Record<string, unknown> = {},
  ip?: string
) {
  try {
    const { createServiceClient } = await import("@/lib/supabase/admin");
    const supabase = createServiceClient();
    await supabase.from("audit_logs").insert({
      user_id: userId,
      action,
      metadata,
      ip,
    });
  } catch {
    // Non-blocking in demo mode
  }
}
