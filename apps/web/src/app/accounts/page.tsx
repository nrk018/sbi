import Link from "next/link";
import { Settings } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AccountSidebar } from "@/components/accounts/AccountSidebar";
import { createClient } from "@/lib/supabase/server";
import { formatINR } from "@sbi/shared";
import type { Account } from "@sbi/shared";

export default async function AccountsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const params = await searchParams;
  const activeTab = params.tab || "summary";

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let accounts: Account[] = [];
  if (user) {
    const { data } = await supabase
      .from("accounts")
      .select("*")
      .eq("user_id", user.id);
    accounts = (data as Account[]) || [];
  }

  if (!accounts.length) {
    const { DEMO_ACCOUNT } = await import("@/lib/demo-data");
    accounts = [DEMO_ACCOUNT];
  }

  const savings = accounts.find((a) => a.type === "savings");

  const tabs = [
    { id: "summary", label: "Account Summary" },
    { id: "transactions", label: "Transactions" },
    { id: "statements", label: "Statements" },
    { id: "spend", label: "Spend Analysis" },
  ];

  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: "Relationship Overview" }]} />

      <div className="flex gap-2 mb-4">
        {["Transaction Accounts", "Deposits", "Loans"].map((tab, i) => (
          <Link
            key={tab}
            href={i === 0 ? "/accounts" : `/${tab.toLowerCase().replace(" ", "-")}`}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              i === 0
                ? "bg-white text-[var(--sbi-purple)] shadow-sm border-b-2 border-[var(--sbi-purple)]"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {tab}
          </Link>
        ))}
      </div>

      <div className="flex gap-6">
        <AccountSidebar accounts={accounts} />

        <div className="flex-1 sbi-card overflow-hidden">
          <div
            className="px-6 py-3 text-white flex items-center justify-between"
            style={{ background: "var(--sbi-purple)" }}
          >
            <div>
              <span className="text-xs opacity-80">SAVINGS A/C</span>
              <p className="font-mono text-sm">
                {savings?.account_number_masked || "XXXXXXXX4794"}
              </p>
            </div>
            <Link
              href="/services?action=profile"
              className="flex items-center gap-1 text-xs hover:underline"
            >
              <Settings size={14} /> Manage Account
            </Link>
          </div>

          <div className="flex border-b border-gray-100 px-6">
            {tabs.map((tab) => (
              <Link
                key={tab.id}
                href={`/accounts?tab=${tab.id}`}
                className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px ${
                  activeTab === tab.id
                    ? "border-[var(--sbi-purple)] text-[var(--sbi-purple)]"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>

          <div className="p-6">
            {activeTab === "transactions" ? (
              <TransactionsList userId={user?.id} />
            ) : (
              <AccountSummary savings={savings} />
            )}
          </div>

          <div className="mx-6 mb-6 border border-gray-100 rounded-lg p-4 flex items-center justify-between hover:border-[var(--sbi-purple)] cursor-pointer">
            <div>
              <p className="font-semibold text-sm">Debit Card</p>
              <p className="text-xs text-gray-500">View, Apply & Manage</p>
            </div>
            <span className="text-gray-400">›</span>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function AccountSummary({ savings }: { savings?: Account }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-3 text-sm">
        <Row label="Account Description" value={savings?.description || "REGULAR SB CHQ-INDIVIDUALS"} />
        <Row label="Currency" value="Rupees" />
        <Row label="Mode of Operation" value={savings?.mode_of_operation || "Single"} />
        <Row label="Rate of Interest" value={`${savings?.interest_rate || 2.5}%`} />
        <div className="flex gap-2">
          <span className="text-gray-500">Nominee(s):</span>
          <Link href="/services?action=nominee" className="text-[var(--sbi-purple)]">
            View Details
          </Link>
        </div>
      </div>
      <div className="bg-gray-50 rounded-lg p-5 space-y-3">
        <div>
          <p className="text-xs text-gray-500">Available Balance</p>
          <p className="text-2xl font-bold">{formatINR(savings?.balance ?? 396584.99)}</p>
        </div>
        <Row label="Hold/Lien Amount" value={formatINR(0)} />
        <Row label="Uncleared Balance" value={formatINR(0)} />
        <Row label="MOD Balance" value={formatINR(0)} />
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

async function TransactionsList({ userId }: { userId?: string }) {
  if (!userId) return <p className="text-gray-500 text-sm">No transactions</p>;

  const supabase = await createClient();
  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(20);

  if (!transactions?.length) {
    const { DEMO_TRANSACTIONS } = await import("@/lib/demo-data");
    return (
      <div className="space-y-2">
        {DEMO_TRANSACTIONS.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between py-3 border-b border-gray-50 text-sm"
          >
            <div>
              <p className="font-medium">{tx.description}</p>
              <p className="text-xs text-gray-400">
                {new Date(tx.created_at).toLocaleDateString("en-IN")} · {tx.category}
              </p>
            </div>
            <span
              className={`font-semibold ${tx.type === "credit" ? "text-green-600" : "text-red-600"}`}
            >
              {tx.type === "credit" ? "+" : "-"}
              {formatINR(tx.amount)}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {transactions.map((tx) => (
        <div
          key={tx.id}
          className="flex items-center justify-between py-3 border-b border-gray-50 text-sm"
        >
          <div>
            <p className="font-medium">{tx.description}</p>
            <p className="text-xs text-gray-400">
              {new Date(tx.created_at).toLocaleDateString("en-IN")} · {tx.category}
            </p>
          </div>
          <span
            className={`font-semibold ${tx.type === "credit" ? "text-green-600" : "text-red-600"}`}
          >
            {tx.type === "credit" ? "+" : "-"}
            {formatINR(tx.amount)}
          </span>
        </div>
      ))}
    </div>
  );
}
