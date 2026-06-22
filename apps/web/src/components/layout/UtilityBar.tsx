"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const utilityTabs = [
  { label: "Banking", href: "/dashboard", active: true },
  { label: "Lifestyle", href: "#", disabled: true },
  { label: "Rewards", href: "#", disabled: true },
];

export function UtilityBar() {
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <div
      className="flex items-center justify-between px-6 text-white text-xs"
      style={{ background: "var(--sbi-purple-dark)", height: "var(--utility-bar-height)" }}
    >
      <div className="flex items-center gap-1">
        {utilityTabs.map((tab) => (
          <Link
            key={tab.label}
            href={tab.href}
            className={`px-4 py-1 rounded-t text-xs font-medium transition-colors ${
              tab.active
                ? "bg-white text-[var(--sbi-purple)]"
                : tab.disabled
                  ? "opacity-50 cursor-not-allowed pointer-events-none"
                  : "hover:bg-white/10"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-4 text-[11px]">
        <span className="hidden md:inline">Get Help: 1800 1234 | help@sbi.co.in</span>
        <select className="bg-transparent border border-white/30 rounded px-1 py-0.5 text-[11px]">
          <option>English</option>
        </select>
        <span className="flex items-center gap-1">
          <button className="hover:underline">A-</button>
          <button className="hover:underline font-bold">A</button>
          <button className="hover:underline">A+</button>
        </span>
        <button
          onClick={handleLogout}
          className="hover:underline font-medium"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
