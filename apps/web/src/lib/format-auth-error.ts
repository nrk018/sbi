export function formatAuthError(err: unknown): string {
  if (!err) return "Something went wrong. Please try again.";
  if (typeof err === "string") return err;

  if (err instanceof Error) {
    if (err.message && err.message !== "{}" && err.message !== "[object Object]") {
      return err.message;
    }
  }

  const e = err as Record<string, unknown>;
  const message = e.message ?? e.msg ?? e.error_description ?? e.error;
  if (typeof message === "string" && message && message !== "{}") {
    return message;
  }

  const code = typeof e.code === "string" ? e.code : typeof e.error_code === "string" ? e.error_code : null;
  if (code) {
    const map: Record<string, string> = {
      user_already_exists: "This email is already registered. Try logging in instead.",
      email_exists: "This email is already registered. Try logging in instead.",
      email_address_invalid: "Invalid email address.",
      weak_password: "Password is too weak. Use at least 12 characters with upper, lower, number, and special character.",
      signup_disabled: "Sign up is disabled. In Supabase go to Authentication → Providers → Email and enable sign up.",
      unexpected_failure:
        "Database setup issue. Open Supabase SQL Editor and run supabase/migrations/001_initial.sql",
      over_email_send_rate_limit: "Too many attempts. Wait a few minutes and try again.",
      validation_failed: "Invalid registration details. Check email and password format.",
    };
    if (map[code]) return map[code];
    return `Registration error (${code}). Check Supabase Auth settings.`;
  }

  if (typeof e.status === "number") {
    return `Registration failed (HTTP ${e.status}). Check Supabase project settings.`;
  }

  return "Registration failed. Confirm database migrations are applied and email sign-up is enabled in Supabase.";
}
