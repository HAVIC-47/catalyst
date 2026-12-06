"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  LayoutGrid,
  Receipt,
  PiggyBank,
  Target,
  Bell,
  NotebookPen,
  Smile,
  ListTodo,
  ShoppingCart,
  Settings,
  Wallet,
  HandCoins,
  Repeat,
  Flame,
  HandHeart,
  type LucideIcon,
} from "lucide-react";
import { useAppData } from "@/hooks/use-app-data";
import { currency } from "@/lib/currency";
import { cn } from "@/lib/utils";
import { tr } from "@/lib/i18n";
import type { Section } from "@/lib/sections";
import { Logo } from "@/components/ui/logo";

type Item = { href: string; label: string; icon: LucideIcon };

// The desktop rail. Sections are grouped by what the visitor came to do, and each
// group carries its own accent hue: its label, its icons and the active row.
const GROUPS: { label: string; sec: Section; items: Item[] }[] = [
  {
    label: "Daily",
    sec: "daily",
    items: [
      { href: "/app", label: "Calendar", icon: CalendarDays },
      { href: "/app/dashboard", label: "Dashboard", icon: LayoutGrid },
      { href: "/app/transactions", label: "Transactions", icon: Receipt },
      { href: "/app/moods", label: "Mood log", icon: Smile },
      { href: "/app/journal", label: "Journal", icon: NotebookPen },
    ],
  },
  {
    label: "Money",
    sec: "money",
    items: [
      { href: "/app/wallets", label: "Wallets", icon: Wallet },
      { href: "/app/budgets", label: "Budgets", icon: PiggyBank },
      { href: "/app/goals", label: "Goals", icon: Target },
      { href: "/app/bills", label: "Bills", icon: Bell },
      { href: "/app/recurring", label: "Recurring", icon: Repeat },
      { href: "/app/dhar", label: "Dhar", icon: HandCoins },
    ],
  },
  {
    label: "Plans",
    sec: "plans",
    items: [
      { href: "/app/challenges", label: "Challenges", icon: Flame },
      { href: "/app/zakat", label: "Zakat", icon: HandHeart },
      { href: "/app/todo", label: "To-do", icon: ListTodo },
      { href: "/app/shopping", label: "To buy", icon: ShoppingCart },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  useAppData(); // re-render when the currency changes
  const cur = currency();
  const isActive = (href: string) => (href === "/app" ? pathname === "/app" : pathname.startsWith(href));

  const link = ({ href, label, icon: Icon }: Item) => {
    const active = isActive(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex min-h-9 items-center gap-3 rounded-xl px-3 text-[0.9375rem] transition-colors duration-150",
          active ? "bg-amber/15 font-semibold text-ink" : "text-ink/75 hover:bg-ink/[0.05] hover:text-ink",
        )}
      >
        <Icon className="h-[18px] w-[18px] shrink-0 text-amber" strokeWidth={active ? 2.25 : 1.75} aria-hidden />
        {tr(label)}
      </Link>
    );
  };

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-panel px-3 pb-4 pt-5 lg:flex">
      <Link href="/app" className="mb-4 flex items-center gap-3 rounded-xl px-3 py-1">
        <Logo size={32} />
        <span className="font-display text-[1.375rem] font-semibold leading-none tracking-tight text-ink">
          {tr("Catalyst")}
        </span>
      </Link>

      <nav aria-label={tr("Primary")} className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto pr-1">
        {GROUPS.map((g) => (
          <div key={g.label} data-sec={g.sec} className="flex flex-col gap-0.5">
            <span className="px-3 pb-1 text-[0.8125rem] font-semibold text-amber">{tr(g.label)}</span>
            {g.items.map(link)}
          </div>
        ))}
      </nav>

      <div data-sec="settings" className="mt-3 flex flex-col gap-0.5 border-t border-line pt-3">
        {link({ href: "/app/settings", label: "Settings", icon: Settings })}
        <span className="px-3 pt-2 text-[0.8125rem] text-ink/60">
          {tr("Currency")}: {cur.symbol.trim()} {cur.code}
        </span>
      </div>
    </aside>
  );
}
