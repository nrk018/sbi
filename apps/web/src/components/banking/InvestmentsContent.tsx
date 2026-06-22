"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { AccountSidebar } from "@/components/accounts/AccountSidebar";
import { TrendingUp, User, PiggyBank, BarChart3, Briefcase } from "lucide-react";

const products = [
  { id: "mf", label: "Mutual Funds", icon: TrendingUp, schemes: ["SBI Bluechip Fund", "SBI Small Cap Fund", "SBI Equity Hybrid"] },
  { id: "nps", label: "NPS", icon: User, schemes: ["Tier I - Aggressive", "Tier I - Moderate"] },
  { id: "ppf", label: "PPF", icon: PiggyBank, schemes: ["Public Provident Fund"] },
  { id: "ipo", label: "IPO", icon: BarChart3, schemes: ["Upcoming IPOs"] },
  { id: "demat", label: "Demat & Securities", icon: Briefcase, schemes: ["Demat Account"] },
];

export function InvestmentsContent() {
  const searchParams = useSearchParams();
  const product = searchParams.get("product") || "mf";
  const prefillAmount = searchParams.get("amount") || "5000";

  const current = products.find((p) => p.id === product) || products[0];
  const [scheme, setScheme] = useState(current.schemes[0]);
  const [amount, setAmount] = useState(prefillAmount);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/banking/mf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scheme, amount: Number(amount) }),
      });
      if (res.ok) setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-6">
      <AccountSidebar />
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {products.map((p) => (
            <a
              key={p.id}
              href={`/investments?product=${p.id}`}
              className={`sbi-card p-3 text-center border-2 ${
                product === p.id ? "border-[var(--sbi-purple)] bg-[var(--sbi-purple-light)]" : "border-transparent"
              }`}
            >
              <p.icon size={24} className="text-[var(--sbi-purple)] mx-auto mb-1" />
              <p className="text-xs font-semibold">{p.label}</p>
            </a>
          ))}
        </div>

        <div className="sbi-card p-6">
          <h2 className="text-lg font-bold text-[var(--sbi-purple)] mb-4">{current.label}</h2>
          {success ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800">
              Investment order placed successfully!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Select Scheme</label>
                <select
                  value={scheme}
                  onChange={(e) => setScheme(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                >
                  {current.schemes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Amount (₹)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min={500}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-[var(--sbi-purple)] text-white px-6 py-2.5 rounded-full text-sm font-medium disabled:opacity-50"
              >
                {loading ? "Processing..." : "Invest Now"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
