"use client";

import { useState } from "react";
import { Eye, EyeOff, Search } from "lucide-react";
import { formatINR } from "@sbi/shared";
import type { Account } from "@sbi/shared";

interface AccountSidebarProps {
  accounts?: Account[];
}

export function AccountSidebar({ accounts = [] }: AccountSidebarProps) {
  const [showBalance, setShowBalance] = useState(false);
  const savings = accounts.find((a) => a.type === "savings");

  return (
    <aside style={{ width: "var(--sidebar-width)" }} className="shrink-0 space-y-4">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search here..."
          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:border-[var(--sbi-purple)]"
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Savings Account</h3>
        {savings ? (
          <div
            className="rounded-xl p-4 text-white mb-2"
            style={{ background: "var(--sbi-purple)" }}
          >
            <p className="text-xs opacity-80 mb-1">A/C Number</p>
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm tracking-wider">
                {showBalance ? savings.account_number_masked : "XXXXXXXX4794"}
              </span>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="opacity-80 hover:opacity-100"
              >
                {showBalance ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {showBalance && (
              <p className="text-lg font-bold mt-2">{formatINR(savings.balance)}</p>
            )}
          </div>
        ) : (
          <div
            className="rounded-xl p-4 text-white mb-2"
            style={{ background: "var(--sbi-purple)" }}
          >
            <p className="text-xs opacity-80 mb-1">A/C Number</p>
            <span className="font-mono text-sm">XXXXXXXX4794</span>
          </div>
        )}
        <ApplyCard label="Apply for a new Savings Account" />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Current Account</h3>
        <ApplyCard label="Apply for a new Current Account" />
      </div>
    </aside>
  );
}

function ApplyCard({ label }: { label: string }) {
  return (
    <button className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 bg-[#f8f9fc] text-sm text-gray-600 hover:border-[var(--sbi-purple)] hover:text-[var(--sbi-purple)] transition-colors flex items-center justify-between group">
      {label}
      <span className="text-[var(--sbi-purple)] group-hover:translate-x-1 transition-transform">
        →
      </span>
    </button>
  );
}
