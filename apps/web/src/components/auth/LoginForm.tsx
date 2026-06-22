"use client";

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatAuthError } from "@/lib/format-auth-error";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/dashboard";
  const turnstileRef = useRef<TurnstileInstance>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [virtualKeyboard, setVirtualKeyboard] = useState(false);

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const verifyRes = await fetch("/api/auth/verify-captcha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: captchaToken || "demo-token" }),
      });

      if (!verifyRes.ok) {
        throw new Error("CAPTCHA verification failed. Please try again.");
      }

      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      await fetch("/api/auth/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login_success" }),
      });

      router.push(redirect);
      router.refresh();
    } catch (err) {
      setError(formatAuthError(err));
      turnstileRef.current?.reset();
      setCaptchaToken("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b px-6 py-2 flex justify-end gap-4 text-xs text-gray-500">
        <Link href="/">Skip to main content</Link>
        <button className="bg-[var(--sbi-blue)] text-white px-3 py-1 rounded">SBI Home Loan</button>
        <button className="bg-green-600 text-white px-3 py-1 rounded">Language ▾</button>
      </div>

      <div className="px-6 py-3 flex items-center gap-2">
        <div className="w-10 h-10 rounded-full bg-[#1a5a96] flex items-center justify-center">
          <div className="w-4 h-6 bg-white rounded-sm" />
        </div>
        <span className="font-bold text-[var(--sbi-blue)] text-lg">SBI ONLINE</span>
      </div>

      <nav className="bg-[var(--sbi-blue)] text-white text-sm mb-6">
        <div className="max-w-6xl mx-auto flex gap-6 px-6 py-2.5">
          <Link href="/">Home</Link>
          <Link href="#">Products & Services</Link>
          <Link href="#">How Do I (Help)</Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 pb-12">
        {/* Login Form */}
        <div>
          <h2 className="text-[var(--sbi-blue)] font-semibold mb-1">Login to OnlineSBI</h2>
          <p className="text-red-600 text-xs mb-4">
            (CARE: Email and password are case sensitive.)
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm text-gray-600 mb-1">Email *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--sbi-blue)]"
                />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm text-gray-600 mb-1">Password *</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[var(--sbi-blue)]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-4 text-xs text-[var(--sbi-blue)]">
              <Link href="/register">New User ? Register here</Link>
              <Link href="#">Forgot Password</Link>
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={virtualKeyboard}
                onChange={(e) => setVirtualKeyboard(e.target.checked)}
              />
              Enable Virtual Keyboard
            </label>

            <div>
              <p className="text-sm text-gray-600 mb-2">Security Verification *</p>
              {siteKey ? (
                <Turnstile
                  ref={turnstileRef}
                  siteKey={siteKey}
                  onSuccess={setCaptchaToken}
                  onExpire={() => setCaptchaToken("")}
                />
              ) : (
                <div className="border border-dashed border-gray-300 rounded p-4 text-sm text-gray-500 bg-gray-50">
                  CAPTCHA disabled in demo mode (set NEXT_PUBLIC_TURNSTILE_SITE_KEY)
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="bg-[var(--sbi-blue-dark)] text-white px-8 py-2 rounded text-sm font-medium hover:bg-[var(--sbi-blue)] disabled:opacity-50"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
              <button
                type="reset"
                className="bg-[var(--sbi-blue-dark)] text-white px-8 py-2 rounded text-sm font-medium"
              >
                Reset
              </button>
            </div>
          </form>

          <div className="mt-4 border border-blue-200 bg-blue-50 p-3 text-xs text-[var(--sbi-blue)]">
            UNAUTHORIZED TRANSACTIONS &apos;ACT FAST&apos; —{" "}
            <Link href="#" className="underline">Click here to Report</Link>
          </div>
        </div>

        {/* Promo Banner */}
        <div
          className="rounded-lg overflow-hidden text-white"
          style={{ background: "linear-gradient(135deg, #0d3d6b 0%, #1a63a3 100%)" }}
        >
          <div className="p-8">
            <h3 className="text-xl font-bold mb-4">
              Your Internet Banking is now live in a new Avatar
            </h3>
            <p className="text-sm font-semibold text-yellow-300 mb-2">YONO SBI NET-BANKING</p>
            <ul className="space-y-2 text-sm mb-6">
              <li className="flex items-center gap-2">
                <span className="text-yellow-300">✓</span> No change in URL
              </li>
              <li className="flex items-center gap-2">
                <span className="text-yellow-300">✓</span> No change in credentials
              </li>
              <li className="flex items-center gap-2">
                <span className="text-yellow-300">✓</span> No Registration required
              </li>
            </ul>
            <div className="bg-white/10 rounded-lg h-40 flex items-center justify-center text-sm opacity-70">
              YONO Dashboard Preview
            </div>
          </div>
          <div className="bg-black/30 p-4 text-[10px] opacity-80">
            Never share your OTP. Change passwords periodically. Use SBI Authenticator app.
          </div>
        </div>
      </div>
    </div>
  );
}
