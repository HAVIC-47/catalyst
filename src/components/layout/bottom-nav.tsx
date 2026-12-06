"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, LayoutGrid, Receipt, MoreHorizontal, Plus, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppData } from "@/hooks/use-app-data";
import { MORE_NAV, MoreSheet } from "@/components/layout/more-sheet";
import { tr } from "@/lib/i18n";

// Mobile bottom bar: Calendar, Dashboard, +, Ledger, More. The centre + scans a
// memo or notes, or, on the To-do / To buy pages, a screenshot of a list that
// becomes tickets. Journal, boards, the rest of the sections, new entry, theme
// and Vault Mode live in the More sheet.
type Tab = { href: string; label: string; icon: LucideIcon };
const CALENDAR: Tab = { href: "/app", label: "Calendar", icon: CalendarDays };
const DASHBOARD: Tab = { href: "/app/dashboard", label: "Dashboard", icon: LayoutGrid };
const LEDGER: Tab = { href: "/app/transactions", label: "Ledger", icon: Receipt };

export function BottomNav() {
  const pathname = usePathname();
  const { openMemo, openListScan } = useAppData();
  const [moreOpen, setMoreOpen] = useState(false);
  const boardKind = pathname.startsWith("/app/todo") ? "todo" : pathname.startsWith("/app/shopping") ? "shopping" : null;

  const moreActive = MORE_NAV.some(({ href }) => pathname.startsWith(href));

  const tabClass = (active: boolean) =>
    cn(
      "flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl text-xs transition-colors duration-150",
      active ? "font-semibold text-ink" : "font-medium text-ink/55 hover:text-ink/80",
    );

  const tab = ({ href, label, icon: Icon }: Tab) => {
    const active = href === "/app" ? pathname === "/app" : pathname.startsWith(href);
    return (
      <Link href={href} aria-current={active ? "page" : undefined} className={tabClass(active)}>
        <span className={cn("flex h-7 w-12 items-center justify-center rounded-full transition-colors", active && "bg-amber/25")}>
          <Icon className="h-5 w-5" strokeWidth={active ? 2.25 : 1.75} aria-hidden />
        </span>
        <span>{tr(label)}</span>
      </Link>
    );
  };

  return (
    <>
      <nav
        aria-label={tr("Primary")}
        className="fixed inset-x-0 bottom-0 z-40 h-[var(--bottomnav-h)] border-t border-line bg-card/95 backdrop-blur-lg lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-auto flex h-full max-w-md items-center justify-between px-2">
          {tab(CALENDAR)}
          {tab(DASHBOARD)}

          {/* The centre action: scan a memo or notes, or a list on the board pages. */}
          <div className="flex flex-1 items-center justify-center">
            <button
              onClick={() => (boardKind ? openListScan(boardKind) : openMemo())}
              aria-label={boardKind ? tr("Add from a screenshot of your list") : tr("Scan a memo or notes")}
              className="entry-btn flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-2xl shadow-entry"
            >
              <Plus className="h-6 w-6" aria-hidden strokeWidth={2.5} />
            </button>
          </div>

          {tab(LEDGER)}

          <button onClick={() => setMoreOpen(true)} aria-label={tr("More sections")} className={tabClass(moreActive)}>
            <span className={cn("flex h-7 w-12 items-center justify-center rounded-full transition-colors", moreActive && "bg-amber/25")}>
              <MoreHorizontal className="h-5 w-5" aria-hidden />
            </span>
            <span>{tr("More")}</span>
          </button>
        </div>
      </nav>

      <MoreSheet open={moreOpen} onClose={() => setMoreOpen(false)} />
    </>
  );
}
