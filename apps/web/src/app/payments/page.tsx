import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AccountSidebar } from "@/components/accounts/AccountSidebar";
import { Send, ArrowLeftRight, Globe, Calendar, FileText, Users } from "lucide-react";

const transferActions = [
  { icon: Send, label: "Quick Transfer", sub: "Upto ₹50,000", href: "/payments?action=quick" },
  { icon: ArrowLeftRight, label: "Send Money", sub: "To own/other account", href: "/payments?action=send" },
  { icon: Globe, label: "Send Money Abroad", sub: "", href: "/payments?action=abroad" },
  { icon: Calendar, label: "Schedule Payments", sub: "", href: "/payments?action=schedule" },
  { icon: FileText, label: "Bill Payments", sub: "", href: "/payments?action=bills" },
  { icon: Users, label: "Manage Payee", sub: "", href: "/payments?action=payee" },
];

export default function PaymentsPage() {
  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: "Payments" }]} />
      <div className="flex gap-6">
        <AccountSidebar />
        <div className="flex-1 space-y-6">
          <div className="sbi-card p-6">
            <h2 className="text-lg font-bold text-[var(--sbi-purple)] mb-4">Fund Transfer</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {transferActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 hover:border-[var(--sbi-purple)] hover:bg-[var(--sbi-purple-light)] transition-colors text-center"
                >
                  <action.icon size={28} className="text-[var(--sbi-purple)]" />
                  <span className="text-sm font-medium">{action.label}</span>
                  {action.sub && <span className="text-xs text-gray-400">{action.sub}</span>}
                </Link>
              ))}
            </div>
          </div>
          <div className="sbi-card p-6">
            <h3 className="font-semibold mb-2">Quick Links</h3>
            <div className="flex gap-4">
              <Link href="/accounts?tab=transactions" className="text-sm text-[var(--sbi-purple)] hover:underline">
                Transaction History
              </Link>
              <Link href="/payments?action=limits" className="text-sm text-[var(--sbi-purple)] hover:underline">
                Manage Limits
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
