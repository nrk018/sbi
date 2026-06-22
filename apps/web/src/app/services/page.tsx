import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AccountSidebar } from "@/components/accounts/AccountSidebar";
import { User, Calendar, FileText, Home, Shield, Lock } from "lucide-react";

const quickServices = [
  { label: "Account Related", icon: User, href: "/services?type=account" },
  { label: "Pension Related", icon: Calendar, href: "/services?type=pension" },
  { label: "Tax Related", icon: FileText, href: "/services?type=tax" },
  { label: "Cheque Services", icon: FileText, href: "/services?type=cheque" },
  { label: "Doorstep Banking", icon: Home, href: "/services?type=doorstep" },
  { label: "Positive Pay System", icon: Shield, href: "/services?type=positive-pay" },
];

const quickLinks = [
  { label: "Manage Nominee", href: "/services?action=nominee" },
  { label: "Manage My Profile", href: "/services?action=profile" },
  { label: "e-Secure Lock", href: "/services?action=lock" },
  { label: "Stop Cheque", href: "/services?action=stop-cheque" },
  { label: "Update My Security", href: "/services?action=security" },
  { label: "Report Unauthorized Transactions", href: "/services?action=report" },
  { label: "Security Question", href: "/services?action=security-q" },
];

export default function ServicesPage() {
  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: "Services" }]} />
      <div className="flex gap-6">
        <AccountSidebar />
        <div className="flex-1 grid md:grid-cols-2 gap-6">
          <div className="sbi-card p-6">
            <h3 className="font-semibold text-[var(--sbi-purple)] mb-4">Quick Services</h3>
            <ul className="space-y-1">
              {quickServices.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="flex items-center gap-3 px-2 py-2 rounded-lg text-sm hover:bg-[var(--sbi-purple-light)]">
                    <s.icon size={18} className="text-[var(--sbi-purple)]" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="sbi-card p-6">
            <h3 className="font-semibold text-[var(--sbi-purple)] mb-4">Quick Links</h3>
            <ul className="space-y-1">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="flex items-center gap-3 px-2 py-2 rounded-lg text-sm hover:bg-[var(--sbi-purple-light)]">
                    <Lock size={16} className="text-[var(--sbi-purple)]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
