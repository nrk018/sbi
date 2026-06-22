import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AccountSidebar } from "@/components/accounts/AccountSidebar";
import { CreditCard, Globe } from "lucide-react";

const cardTypes = [
  { label: "Credit Cards", type: "credit", desc: "Cashback, rewards & travel benefits" },
  { label: "Debit Cards", type: "debit", desc: "View, Apply & Manage your debit card" },
  { label: "Forex Cards", type: "forex", icon: Globe, desc: "Multi-currency travel card" },
  { label: "NCMC", type: "ncmc", desc: "National Common Mobility Card" },
];

export default function CardsPage() {
  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: "Cards" }]} />
      <div className="flex gap-6">
        <AccountSidebar />
        <div className="flex-1 grid md:grid-cols-2 gap-4">
          {cardTypes.map((card) => (
            <Link
              key={card.type}
              href={`/cards?type=${card.type}`}
              className="sbi-card p-6 hover:border-[var(--sbi-purple)] border-2 border-transparent transition-colors"
            >
              <CreditCard size={32} className="text-[var(--sbi-purple)] mb-3" />
              <h3 className="font-semibold">{card.label}</h3>
              <p className="text-sm text-gray-500 mt-1">{card.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
