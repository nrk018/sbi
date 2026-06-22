import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { sidebarQuickLinks } from "@/config/nav-config";

export function QuickLinksSidebar() {
  const sections = [
    { title: "Investments", links: sidebarQuickLinks.investments },
    { title: "Loans", links: sidebarQuickLinks.loans },
    { title: "Deposits", links: sidebarQuickLinks.deposits },
    { title: "Insurance", links: sidebarQuickLinks.insurance },
    { title: "Cards", links: sidebarQuickLinks.cards },
    { title: "Services", links: sidebarQuickLinks.services },
  ];

  return (
    <aside className="space-y-4">
      <div className="sbi-card p-4">
        <h3 className="font-semibold text-sm text-gray-800 mb-3">
          Pre-Approved offers for you
        </h3>
        <div className="border border-gray-100 rounded-lg p-3 bg-[var(--sbi-purple-light)]">
          <p className="text-xs font-semibold text-[var(--sbi-purple)]">Business Loan</p>
          <p className="text-xs text-gray-600 mt-1">
            You are eligible for a Pre-Approved Business Loan.
          </p>
        </div>
      </div>

      {sections.map((section) => (
        <div key={section.title} className="sbi-card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm text-[var(--sbi-purple)]">
              {section.title}
            </h3>
            <Link href={`/${section.title.toLowerCase()}`} className="text-xs text-[var(--sbi-purple)]">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {section.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[var(--sbi-purple-light)] text-center group"
              >
                <link.icon size={20} className="text-[var(--sbi-purple)]" />
                <span className="text-[10px] text-gray-600 group-hover:text-[var(--sbi-purple)]">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </aside>
  );
}

export function RelationshipCarousel() {
  const cards = [
    {
      title: "Transaction Accounts",
      subtitle: "Combined Balance",
      gradient: "linear-gradient(135deg, var(--sbi-magenta) 0%, var(--sbi-magenta-end) 100%)",
      links: [
        { label: "View Accounts", href: "/accounts" },
        { label: "Transactions", href: "/accounts?tab=transactions" },
      ],
    },
    {
      title: "Deposits",
      subtitle: "Grow your money faster. Check out our high-yield deposits.",
      gradient: "linear-gradient(135deg, #e8dff5 0%, #d4c4e8 100%)",
      textDark: true,
      links: [{ label: "Explore", href: "/deposits" }],
    },
    {
      title: "Loans",
      subtitle: "Find the perfect loan. Ready to make that big purchase?",
      gradient: "linear-gradient(135deg, #e8dff5 0%, #d4c4e8 100%)",
      textDark: true,
      links: [{ label: "Manage loans", href: "/loans" }],
    },
  ];

  return (
    <div>
      <h2 className="text-lg font-bold text-[var(--sbi-purple)] mb-4">
        Relationship Overview
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`rounded-2xl p-6 min-w-[260px] flex-shrink-0 ${card.textDark ? "text-gray-800" : "text-white"}`}
            style={{ background: card.gradient }}
          >
            <h3 className="font-bold text-lg mb-2">{card.title}</h3>
            <p className={`text-sm mb-4 ${card.textDark ? "text-gray-600" : "opacity-90"}`}>
              {card.subtitle}
            </p>
            <div className="flex gap-4">
              {card.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium underline ${card.textDark ? "text-[var(--sbi-purple)]" : ""}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
        <button className="min-w-[40px] h-[40px] self-center rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[var(--sbi-purple)] hover:text-[var(--sbi-purple)]">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

export function PaymentsWidget() {
  const actions = [
    { label: "Quick Transfer", sub: "Upto ₹50,000" },
    { label: "Send Money", sub: "To own/other account" },
    { label: "Send Money Abroad", sub: "" },
    { label: "Schedule Payments", sub: "" },
  ];

  return (
    <div className="sbi-card p-6">
      <div className="flex gap-4 border-b border-gray-100 mb-4">
        <button className="text-sm font-semibold text-[var(--sbi-purple)] border-b-2 border-[var(--sbi-purple)] pb-2">
          Fund Transfer
        </button>
        <button className="text-sm text-gray-500 pb-2">Bill payments</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        {actions.map((a) => (
          <Link
            key={a.label}
            href="/payments"
            className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-[var(--sbi-purple-light)] text-center"
          >
            <div className="w-10 h-10 rounded-full border-2 border-[var(--sbi-purple)] flex items-center justify-center">
              <span className="text-[var(--sbi-purple)] text-lg">→</span>
            </div>
            <span className="text-xs font-medium text-gray-700">{a.label}</span>
            {a.sub && <span className="text-[10px] text-gray-400">{a.sub}</span>}
          </Link>
        ))}
      </div>
      <p className="text-xs text-gray-400">
        You&apos;re yet to make your first transfer.{" "}
        <Link href="/payments" className="text-[var(--sbi-purple)]">
          Try now →
        </Link>
      </p>
    </div>
  );
}

export function UpcomingPaymentsWidget() {
  return (
    <div className="sbi-card p-6 flex flex-col items-center text-center">
      <div className="w-24 h-24 bg-[var(--sbi-purple-light)] rounded-full flex items-center justify-center mb-4 text-4xl">
        📅
      </div>
      <h3 className="font-semibold text-gray-800 mb-1">Never Miss Your Payments Now</h3>
      <p className="text-xs text-gray-500 mb-4">
        Track and get reminder for your upcoming Payments.
      </p>
      <Link
        href="/payments?action=bills"
        className="border-2 border-[var(--sbi-purple)] text-[var(--sbi-purple)] px-6 py-2 rounded-full text-sm font-medium hover:bg-[var(--sbi-purple-light)]"
      >
        Pay Bills
      </Link>
    </div>
  );
}

export function FeatureBanners() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Link
        href="/loans?action=credit"
        className="rounded-xl p-5 text-white flex items-center justify-between"
        style={{ background: "var(--sbi-purple)" }}
      >
        <span className="font-semibold">Check your Credit Score →</span>
        <span className="text-3xl">📊</span>
      </Link>
      <Link
        href="/pfm"
        className="rounded-xl p-5 text-white flex items-center justify-between"
        style={{ background: "var(--sbi-purple)" }}
      >
        <span className="font-semibold">Personal Finance Manager →</span>
        <span className="text-3xl">📋</span>
      </Link>
    </div>
  );
}
