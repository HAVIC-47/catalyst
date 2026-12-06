"use client";

import Link from "next/link";
import { CalendarDays, Camera, Plus } from "lucide-react";
import { useAppData } from "@/hooks/use-app-data";
import { UserMenu } from "@/components/features/user-menu";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { VaultModeToggle } from "@/components/features/vault-mode-toggle";
import { Logo } from "@/components/ui/logo";

import { fmt } from "@/lib/utils";
import { tr } from "@/lib/i18n";

export function Topbar() {
  const { openEntry, openMemo } = useAppData();
  const today = new Date();

  return (
    <header className="sticky top-0 z-30 flex h-[var(--topbar-h)] items-center gap-3 border-b border-line bg-paper/90 px-4 backdrop-blur-lg sm:px-6 lg:h-16 lg:px-8">
      {/* Phones and tablets: the wordmark (the rail carries it on computers). */}
      <Link href="/app" className="flex items-center gap-2 lg:hidden">
        <Logo size={26} />
        <span className="font-display text-lg font-semibold tracking-tight">{tr("Catalyst")}</span>
      </Link>

      <div className="ml-auto flex items-center gap-2 lg:ml-0" title={tr("Today")}>
        <CalendarDays className="h-4 w-4 text-ink/55" aria-hidden />
        <span className="font-display text-sm font-medium text-ink lg:text-[0.9375rem]">
          <span className="sr-only">{tr("Today")}: </span>
          {fmt(today, "EEE, MMM d")}
        </span>
      </div>

      {/* Desktop actions. Phones and tablets have them in the bottom bar (+ scans a
          memo or notes, or a list on the boards) and the More sheet. */}
      <div className="ml-auto hidden items-center gap-2 lg:flex">
        <VaultModeToggle />
        <button
          onClick={() => openMemo()}
          title={tr("Scan a memo, a receipt or a screenshot of your notes")}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-card px-4 text-sm font-medium text-ink shadow-card transition-colors hover:bg-ink/[0.03]"
        >
          <Camera className="h-4 w-4" aria-hidden />
          {tr("Scan memo")}
        </button>
        <button
          onClick={() => openEntry()}
          className="entry-btn inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold shadow-entry"
        >
          <Plus className="h-4 w-4" aria-hidden strokeWidth={2.5} />
          {tr("Entry")}
        </button>
        <span className="mx-1 h-6 w-px bg-line" aria-hidden />
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
