import {
  ArrowLeftRight,
  Banknote,
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  Car,
  CreditCard,
  FileText,
  Globe,
  Heart,
  HelpCircle,
  Home,
  Landmark,
  Lock,
  PiggyBank,
  RefreshCw,
  Send,
  Shield,
  TrendingUp,
  User,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export interface NavMenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavMenuSection {
  title: string;
  items: NavMenuItem[];
}

export interface NavItem {
  label: string;
  href: string;
  sections?: NavMenuSection[];
}

export const mainNavItems: NavItem[] = [
  { label: "Overview", href: "/dashboard" },
  {
    label: "Accounts",
    href: "/accounts",
    sections: [
      {
        title: "Account Types",
        items: [
          { label: "Savings Account", href: "/accounts", icon: PiggyBank },
          { label: "Current Account", href: "/accounts?type=current", icon: Building2 },
          { label: "View All Accounts", href: "/accounts", icon: Wallet },
        ],
      },
    ],
  },
  {
    label: "Payments",
    href: "/payments",
    sections: [
      {
        title: "Fund Transfer",
        items: [
          { label: "Quick Transfer", href: "/payments?action=quick", icon: Send },
          { label: "Send Money", href: "/payments?action=send", icon: ArrowLeftRight },
          { label: "Manage Payee", href: "/payments?action=payee", icon: Users },
          { label: "Schedule Payments", href: "/payments?action=schedule", icon: Calendar },
          { label: "Send Money Abroad", href: "/payments?action=abroad", icon: Globe },
          { label: "Bill Payments", href: "/payments?action=bills", icon: FileText },
        ],
      },
      {
        title: "Quick Links",
        items: [
          { label: "Transaction History", href: "/accounts?tab=transactions", icon: FileText },
          { label: "Manage Limits", href: "/payments?action=limits", icon: Shield },
        ],
      },
    ],
  },
  {
    label: "Deposits",
    href: "/deposits",
    sections: [
      {
        title: "Products",
        items: [
          { label: "Fixed Deposit", href: "/deposits?product=fd", icon: Banknote },
          { label: "Recurring Deposit", href: "/deposits?product=rd", icon: RefreshCw },
          { label: "Annuity Deposit", href: "/deposits?product=annuity", icon: Calendar },
          { label: "Auto Sweep", href: "/deposits?product=auto-sweep", icon: RefreshCw },
        ],
      },
      {
        title: "Quick Links",
        items: [
          { label: "Manage Deposits", href: "/deposits?action=manage", icon: Banknote },
          { label: "View Interest Rate", href: "/deposits?action=rates", icon: TrendingUp },
          { label: "Manage PPF Accounts", href: "/deposits?action=ppf", icon: PiggyBank },
          { label: "Requests", href: "/deposits?action=requests", icon: FileText },
        ],
      },
    ],
  },
  {
    label: "Loans",
    href: "/loans",
    sections: [
      {
        title: "Products",
        items: [
          { label: "Personal Loan", href: "/loans?type=personal", icon: User },
          { label: "Loan Against Mutual Fund", href: "/loans?type=lamf", icon: TrendingUp },
          { label: "Home Loan", href: "/loans?type=home", icon: Home },
          { label: "Overdraft against Deposit", href: "/loans?type=overdraft", icon: Banknote },
          { label: "Education Loan", href: "/loans?type=education", icon: Landmark },
          { label: "Gold Loan", href: "/loans?type=gold", icon: Wallet },
        ],
      },
      {
        title: "Quick Links",
        items: [
          { label: "View Existing Loans", href: "/loans?action=existing", icon: FileText },
          { label: "Manage Loans", href: "/loans?action=manage", icon: Briefcase },
          { label: "Check your Credit Score", href: "/loans?action=credit", icon: BarChart3 },
          { label: "Calculate Loan EMI", href: "/loans?action=emi", icon: HelpCircle },
        ],
      },
    ],
  },
  {
    label: "Cards",
    href: "/cards",
    sections: [
      {
        title: "Products",
        items: [
          { label: "Credit Cards", href: "/cards?type=credit", icon: CreditCard },
          { label: "Debit Cards", href: "/cards?type=debit", icon: CreditCard },
          { label: "Forex Cards", href: "/cards?type=forex", icon: Globe },
          { label: "NCMC", href: "/cards?type=ncmc", icon: CreditCard },
        ],
      },
      {
        title: "Quick Links",
        items: [
          { label: "Manage Credit Card", href: "/cards?action=credit", icon: CreditCard },
          { label: "Manage Debit Card", href: "/cards?action=debit", icon: CreditCard },
          { label: "Manage Forex Card", href: "/cards?action=forex", icon: Globe },
        ],
      },
    ],
  },
  {
    label: "Investments",
    href: "/investments",
    sections: [
      {
        title: "Products",
        items: [
          { label: "Mutual Funds", href: "/investments?product=mf", icon: TrendingUp },
          { label: "NPS", href: "/investments?product=nps", icon: User },
          { label: "PPF", href: "/investments?product=ppf", icon: PiggyBank },
          { label: "IPO", href: "/investments?product=ipo", icon: BarChart3 },
          { label: "Demat & Securities", href: "/investments?product=demat", icon: Briefcase },
        ],
      },
      {
        title: "Quick Links",
        items: [
          { label: "Manage Mutual Fund", href: "/investments?action=mf", icon: TrendingUp },
          { label: "Manage NPS Account", href: "/investments?action=nps", icon: User },
          { label: "Manage PPF", href: "/investments?action=ppf", icon: PiggyBank },
        ],
      },
    ],
  },
  {
    label: "Insurance",
    href: "/insurance",
    sections: [
      {
        title: "Life Insurance",
        items: [
          { label: "Protection Plans", href: "/insurance?type=protection", icon: Shield },
          { label: "Child Plans", href: "/insurance?type=child", icon: Users },
          { label: "Retirement Plans", href: "/insurance?type=retirement", icon: Calendar },
          { label: "Wealth Creation", href: "/insurance?type=wealth", icon: TrendingUp },
          { label: "Savings Plans", href: "/insurance?type=savings", icon: PiggyBank },
          { label: "Group Plans", href: "/insurance?type=group", icon: Users },
        ],
      },
      {
        title: "General Insurance",
        items: [
          { label: "Health Plans", href: "/insurance?type=health", icon: Heart },
          { label: "Motor Insurance", href: "/insurance?type=motor", icon: Car },
          { label: "Travel Insurance", href: "/insurance?type=travel", icon: Globe },
          { label: "Accident Insurance", href: "/insurance?type=accident", icon: Shield },
          { label: "Group Plans", href: "/insurance?type=general-group", icon: Users },
        ],
      },
      {
        title: "Quick Links",
        items: [
          { label: "Manage Policies", href: "/insurance?action=manage", icon: FileText },
          { label: "Resume Application", href: "/insurance?action=resume", icon: RefreshCw },
          { label: "Tools & Calculators", href: "/insurance?action=tools", icon: HelpCircle },
        ],
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    sections: [
      {
        title: "Quick Services",
        items: [
          { label: "Account Related", href: "/services?type=account", icon: User },
          { label: "Pension Related", href: "/services?type=pension", icon: Calendar },
          { label: "Tax Related", href: "/services?type=tax", icon: FileText },
          { label: "Cheque Services", href: "/services?type=cheque", icon: FileText },
          { label: "Doorstep Banking", href: "/services?type=doorstep", icon: Home },
          { label: "Positive Pay System", href: "/services?type=positive-pay", icon: Shield },
        ],
      },
      {
        title: "Quick Links",
        items: [
          { label: "Manage Nominee", href: "/services?action=nominee", icon: Users },
          { label: "Manage My Profile", href: "/services?action=profile", icon: User },
          { label: "e-Secure Lock", href: "/services?action=lock", icon: Lock },
          { label: "Stop Cheque", href: "/services?action=stop-cheque", icon: FileText },
          { label: "Update My Security", href: "/services?action=security", icon: Shield },
          { label: "Report Unauthorized Transactions", href: "/services?action=report", icon: HelpCircle },
          { label: "Security Question", href: "/services?action=security-q", icon: HelpCircle },
        ],
      },
    ],
  },
];

export const sidebarQuickLinks = {
  investments: [
    { label: "Mutual Funds", href: "/investments?product=mf", icon: TrendingUp },
    { label: "Demat & Securities", href: "/investments?product=demat", icon: Briefcase },
    { label: "NPS", href: "/investments?product=nps", icon: User },
    { label: "PPF", href: "/investments?product=ppf", icon: PiggyBank },
  ],
  loans: [
    { label: "Personal Loan", href: "/loans?type=personal", icon: User },
    { label: "Loan Against MF", href: "/loans?type=lamf", icon: TrendingUp },
    { label: "Home Loan", href: "/loans?type=home", icon: Home },
    { label: "Gold Loan", href: "/loans?type=gold", icon: Wallet },
  ],
  deposits: [
    { label: "Fixed Deposit", href: "/deposits?product=fd", icon: Banknote },
    { label: "Recurring Deposit", href: "/deposits?product=rd", icon: RefreshCw },
    { label: "Annuity Deposit", href: "/deposits?product=annuity", icon: Calendar },
    { label: "Auto Sweep", href: "/deposits?product=auto-sweep", icon: RefreshCw },
  ],
  insurance: [
    { label: "Life", href: "/insurance?type=protection", icon: Shield },
    { label: "Health", href: "/insurance?type=health", icon: Heart },
    { label: "Accident", href: "/insurance?type=accident", icon: Shield },
    { label: "Motor", href: "/insurance?type=motor", icon: Car },
  ],
  cards: [
    { label: "Credit Cards", href: "/cards?type=credit", icon: CreditCard },
    { label: "Debit Cards", href: "/cards?type=debit", icon: CreditCard },
    { label: "Forex Cards", href: "/cards?type=forex", icon: Globe },
    { label: "NCMC", href: "/cards?type=ncmc", icon: CreditCard },
  ],
  services: [
    { label: "Account Related", href: "/services?type=account", icon: User },
    { label: "Tax Related", href: "/services?type=tax", icon: FileText },
    { label: "Cheque Services", href: "/services?type=cheque", icon: FileText },
    { label: "e-Secure Lock", href: "/services?action=lock", icon: Lock },
  ],
};
