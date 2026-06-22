import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AccountSidebar } from "@/components/accounts/AccountSidebar";
import { Shield, Heart, Car, Globe, Users } from "lucide-react";

const lifePlans = [
  "Protection Plans", "Child Plans", "Retirement Plans",
  "Wealth Creation", "Savings Plans", "Group Plans",
];

const generalPlans = [
  { label: "Health Plans", icon: Heart },
  { label: "Motor Insurance", icon: Car },
  { label: "Travel Insurance", icon: Globe },
  { label: "Accident Insurance", icon: Shield },
  { label: "Group Plans", icon: Users },
];

export default function InsurancePage() {
  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: "Insurance" }]} />
      <div className="flex gap-6">
        <AccountSidebar />
        <div className="flex-1 grid md:grid-cols-3 gap-6">
          <div className="sbi-card p-6">
            <h3 className="font-semibold text-[var(--sbi-purple)] mb-4">Life Insurance</h3>
            <ul className="space-y-2">
              {lifePlans.map((plan) => (
                <li key={plan}>
                  <Link href={`/insurance?type=${plan.toLowerCase().replace(" ", "-")}`} className="flex items-center gap-2 text-sm text-gray-700 hover:text-[var(--sbi-purple)] py-1">
                    <Shield size={16} className="text-[var(--sbi-purple)]" />
                    {plan}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="sbi-card p-6">
            <h3 className="font-semibold text-[var(--sbi-purple)] mb-4">General Insurance</h3>
            <ul className="space-y-2">
              {generalPlans.map((plan) => (
                <li key={plan.label}>
                  <Link href={`/insurance?type=${plan.label.toLowerCase().replace(" ", "-")}`} className="flex items-center gap-2 text-sm text-gray-700 hover:text-[var(--sbi-purple)] py-1">
                    <plan.icon size={16} className="text-[var(--sbi-purple)]" />
                    {plan.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="sbi-card p-6">
            <h3 className="font-semibold text-[var(--sbi-purple)] mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/insurance?action=manage" className="text-[var(--sbi-purple)] hover:underline">Manage Policies</Link></li>
              <li><Link href="/insurance?action=resume" className="text-[var(--sbi-purple)] hover:underline">Resume Application</Link></li>
              <li><Link href="/insurance?action=tools" className="text-[var(--sbi-purple)] hover:underline">Tools & Calculators</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
