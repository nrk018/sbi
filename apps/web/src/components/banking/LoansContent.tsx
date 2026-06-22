"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { AccountSidebar } from "@/components/accounts/AccountSidebar";
import { Home, User, GraduationCap, Wallet, TrendingUp } from "lucide-react";
import { formatINR } from "@sbi/shared";

const loanProducts = [
  { id: "personal", label: "Personal Loan", icon: User, rate: 10.5, max: 2000000 },
  { id: "home", label: "Home Loan", icon: Home, rate: 8.5, max: 50000000 },
  { id: "education", label: "Education Loan", icon: GraduationCap, rate: 9.0, max: 10000000 },
  { id: "gold", label: "Gold Loan", icon: Wallet, rate: 9.5, max: 5000000 },
  { id: "lamf", label: "Loan Against MF", icon: TrendingUp, rate: 10.0, max: 10000000 },
];

export function LoansContent() {
  const searchParams = useSearchParams();
  const loanType = searchParams.get("type") || "home";
  const prefillAmount = searchParams.get("amount") || "";

  const product = loanProducts.find((p) => p.id === loanType) || loanProducts[1];
  const [amount, setAmount] = useState(prefillAmount || "2500000");
  const [tenure, setTenure] = useState("240");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const emi =
    (Number(amount) * (product.rate / 1200) * Math.pow(1 + product.rate / 1200, Number(tenure))) /
    (Math.pow(1 + product.rate / 1200, Number(tenure)) - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/banking/loan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          loan_type: product.label,
          amount: Number(amount),
          tenure_months: Number(tenure),
          metadata: { emi: Math.round(emi) },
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
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {loanProducts.map((p) => (
            <a
              key={p.id}
              href={`/loans?type=${p.id}`}
              className={`sbi-card p-4 flex items-center gap-3 hover:border-[var(--sbi-purple)] border-2 ${
                loanType === p.id ? "border-[var(--sbi-purple)] bg-[var(--sbi-purple-light)]" : "border-transparent"
              }`}
            >
              <p.icon size={28} className="text-[var(--sbi-purple)] shrink-0" />
              <div>
                <p className="text-sm font-semibold">{p.label}</p>
                <p className="text-xs text-gray-500">From {p.rate}% p.a.</p>
              </div>
            </a>
          ))}
        </div>

        <div className="sbi-card p-6">
          <h2 className="text-lg font-bold text-[var(--sbi-purple)] mb-4">
            Apply for {product.label}
          </h2>

          {success ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800">
              Loan application submitted! Our team will contact you within 24 hours.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Loan Amount (₹)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  max={product.max}
                  min={100000}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
                <p className="text-xs text-gray-400 mt-1">Max: {formatINR(product.max)}</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Tenure (months)</label>
                <select
                  value={tenure}
                  onChange={(e) => setTenure(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                >
                  <option value="60">5 years</option>
                  <option value="120">10 years</option>
                  <option value="180">15 years</option>
                  <option value="240">20 years</option>
                </select>
              </div>
              <div className="bg-[var(--sbi-purple-light)] rounded-lg p-4">
                <p className="text-sm text-gray-600">Estimated EMI</p>
                <p className="text-2xl font-bold text-[var(--sbi-purple)]">
                  {formatINR(Math.round(emi))}/month
                </p>
                <p className="text-xs text-gray-500 mt-1">@ {product.rate}% p.a.</p>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-[var(--sbi-purple)] text-white px-6 py-2.5 rounded-full text-sm font-medium disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Apply Now"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
