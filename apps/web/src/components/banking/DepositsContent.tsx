"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { AccountSidebar } from "@/components/accounts/AccountSidebar";
import { Banknote, RefreshCw, Calendar } from "lucide-react";
import { DEPOSIT_RATES } from "@sbi/shared";

const products = [
  { id: "fd", label: "Fixed Deposit", icon: Banknote, desc: "Lump sum investment with guaranteed returns" },
  { id: "rd", label: "Recurring Deposit", icon: RefreshCw, desc: "Save monthly with disciplined investing" },
  { id: "annuity", label: "Annuity Deposit", icon: Calendar, desc: "Regular income after maturity" },
  { id: "auto-sweep", label: "Auto Sweep", icon: RefreshCw, desc: "Automatic surplus transfer to FD" },
];

export function DepositsContent() {
  const searchParams = useSearchParams();
  const product = searchParams.get("product") || "fd";
  const [amount, setAmount] = useState(searchParams.get("amount") || "50000");
  const [tenure, setTenure] = useState(searchParams.get("tenure") || "12");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const rate =
    DEPOSIT_RATES.find(
      (r) => r.product === "FD" && r.tenure_months === Number(tenure)
    )?.rate ?? 7.1;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/banking/fd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(amount),
          tenure_months: Number(tenure),
          rate,
        }),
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p) => (
            <a
              key={p.id}
              href={`/deposits?product=${p.id}`}
              className={`sbi-card p-4 text-center hover:border-[var(--sbi-purple)] border-2 transition-colors ${
                product === p.id ? "border-[var(--sbi-purple)] bg-[var(--sbi-purple-light)]" : "border-transparent"
              }`}
            >
              <p.icon size={32} className="text-[var(--sbi-purple)] mx-auto mb-2" />
              <p className="text-sm font-semibold">{p.label}</p>
              <p className="text-xs text-gray-500 mt-1">{p.desc}</p>
            </a>
          ))}
        </div>

        <div className="sbi-card p-6">
          <h2 className="text-lg font-bold text-[var(--sbi-purple)] mb-4">
            Apply for {products.find((p) => p.id === product)?.label || "Fixed Deposit"}
          </h2>

          {success ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800">
              Fixed Deposit application submitted successfully! Reference will be shared via email.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Amount (₹)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min={1000}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--sbi-purple)]"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Tenure (months)</label>
                <select
                  value={tenure}
                  onChange={(e) => setTenure(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--sbi-purple)]"
                >
                  <option value="12">12 months — 7.10% p.a.</option>
                  <option value="24">24 months — 7.30% p.a.</option>
                  <option value="36">36 months — 7.50% p.a.</option>
                </select>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 text-sm">
                <p>
                  Interest Rate: <strong>{rate}% p.a.</strong>
                </p>
                <p className="text-gray-500 mt-1">
                  Maturity Amount: ₹
                  {(
                    Number(amount) *
                    (1 + (rate / 100) * (Number(tenure) / 12))
                  ).toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </p>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-[var(--sbi-purple)] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 disabled:opacity-50"
              >
                {loading ? "Processing..." : "Apply Now"}
              </button>
            </form>
          )}
        </div>

        <div className="sbi-card p-6">
          <h3 className="font-semibold mb-3">Current Interest Rates</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-gray-500">
                <th className="pb-2">Product</th>
                <th className="pb-2">Tenure</th>
                <th className="pb-2">Rate</th>
              </tr>
            </thead>
            <tbody>
              {DEPOSIT_RATES.map((r) => (
                <tr key={`${r.product}-${r.tenure_months}`} className="border-b border-gray-50">
                  <td className="py-2">{r.product}</td>
                  <td>{r.tenure_months} months</td>
                  <td className="font-semibold text-[var(--sbi-purple)]">{r.rate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
