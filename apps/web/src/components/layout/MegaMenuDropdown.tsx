import Link from "next/link";
import type { NavMenuSection } from "@/config/nav-config";

interface MegaMenuDropdownProps {
  sections: NavMenuSection[];
}

export function MegaMenuDropdown({ sections }: MegaMenuDropdownProps) {
  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-lg border border-gray-100 p-6 z-50"
      style={{
        width: "var(--mega-menu-width)",
        marginTop: "-1px",
      }}
    >
      <div
        className="grid gap-8"
        style={{ gridTemplateColumns: `repeat(${sections.length}, 1fr)` }}
      >
        {sections.map((section) => (
          <div key={section.title}>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 pb-2 border-b border-gray-100">
              {section.title}
            </h4>
            <ul className="space-y-1">
              {section.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-gray-700 hover:bg-[var(--sbi-purple-light)] hover:text-[var(--sbi-purple)] transition-colors group"
                  >
                    <item.icon
                      size={18}
                      className="text-[var(--sbi-purple)] shrink-0"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
