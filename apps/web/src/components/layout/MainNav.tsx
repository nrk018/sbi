"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bell, Search } from "lucide-react";
import { mainNavItems } from "@/config/nav-config";
import { MegaMenuDropdown } from "./MegaMenuDropdown";

interface MainNavProps {
  userInitials?: string;
  userName?: string;
}

export function MainNav({ userInitials = "NR", userName = "My Profile" }: MainNavProps) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <header
      className="bg-white border-b border-gray-100 relative z-40"
      style={{ height: "var(--main-nav-height)" }}
    >
      <div className="sbi-container flex items-center justify-between h-full">
        <Link href="/dashboard" className="flex items-center gap-2 shrink-0">
          <div className="flex flex-col leading-tight">
            <span className="text-[10px] text-[var(--sbi-purple)] font-semibold tracking-wider uppercase">
              yono
            </span>
            <span className="text-sm font-bold text-[var(--sbi-purple-dark)]">
              SBI NET-BANKING
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-0 h-full">
          {mainNavItems.map((item) => (
            <div
              key={item.label}
              className="relative h-full flex items-center"
              onMouseEnter={() => item.sections && setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href={item.href}
                className={`px-3 py-2 text-sm font-medium transition-colors relative h-full flex items-center ${
                  isActive(item.href)
                    ? "text-[var(--sbi-purple)]"
                    : "text-gray-600 hover:text-[var(--sbi-purple)]"
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-2 right-2 h-[3px] bg-[var(--sbi-purple)] rounded-t" />
                )}
              </Link>
              {item.sections && openMenu === item.label && (
                <MegaMenuDropdown sections={item.sections} />
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="p-2 text-[var(--sbi-purple)] hover:bg-[var(--sbi-purple-light)] rounded-full">
            <Search size={18} />
          </button>
          <button className="p-2 text-[var(--sbi-purple)] hover:bg-[var(--sbi-purple-light)] rounded-full relative">
            <Bell size={18} />
          </button>
          <Link
            href="/services?action=profile"
            className="flex items-center gap-2 bg-[var(--sbi-purple-light)] rounded-full pl-1 pr-3 py-1"
          >
            <span className="w-8 h-8 rounded-full bg-[var(--sbi-purple)] text-white text-xs font-bold flex items-center justify-center">
              {userInitials}
            </span>
            <span className="text-xs font-medium text-[var(--sbi-purple)] hidden sm:inline">
              {userName}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
