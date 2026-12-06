"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  PiggyBank,
  Target,
  Bell,
  NotebookPen,
  Smile,
  ListTodo,
  ShoppingCart,
  Settings,
  LogOut,
  Plus,
  X,
  Wallet,
  HandCoins,
  Repeat,
  Flame,
  HandHeart,
  type LucideIcon,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { useAppData } from "@/hooks/use-app-data";
import { VaultModeToggle } from "@/components/features/vault-mode-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { tr } from "@/lib/i18n";

/** Sections that aren't in the phone's bottom bar (Calendar, Dashboard, Ledger are). */
export const MORE_NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/app/journal", label: "Journal", icon: NotebookPen },
  { href: "/app/moods", label: "Mood log", icon: Smile },
  { href: "/app/todo", label: "To-do", icon: ListTodo },
  { href: "/app/shopping", label: "To buy", icon: ShoppingCart },
  { href: "/app/wallets", label: "Wallets", icon: Wallet },
  { href: "/app/dhar", label: "Dhar", icon: HandCoins },
  { href: "/app/budgets", label: "Budgets", icon: PiggyBank },
  { href: "/app/goals", label: "Goals", icon: Target },
  { href: "/app/bills", label: "Bills", icon: Bell },
  { href: "/app/recurring", label: "Recurring", icon: Repeat },
  { href: "/app/challenges", label: "Challenges", icon: Flame },
  { href: "/app/zakat", label: "Zakat", icon: HandHeart },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

export function MoreSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { openEntry } = useAppData();
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    createClient()
      .auth.getUser()
      .then(({ data }) => setEmail(data.user?.email ?? null));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const signOut = async () => {
    await createClient().auth.signOut({ scope: "local" }); // this device; Settings → Account can sign out the others
    onClose();
    router.push("/login");
    router.refresh();
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-xs" onClick={onClose} aria-hidden />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={tr("More sections")}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-card p-5 shadow-card"
            style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 1rem)" }}
          >
            <div className="mx-auto -mt-1 mb-3 h-1 w-10 rounded-full bg-ink/15" aria-hidden />
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-xl font-semibold">{tr("More")}</span>
              <button
                onClick={onClose}
                aria-label={tr("Close")}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-ink/55 transition-colors hover:bg-ink/[0.05] hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            {/* nav grid */}
            <div className="grid grid-cols-4 gap-2">
              {MORE_NAV.map(({ href, label, icon: Icon }) => {
                const active = pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={onClose}
                    className={cn(
                      "flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-2xl px-1 text-center text-xs font-medium transition-colors duration-150",
                      active ? "bg-amber/25 text-ink" : "bg-paper text-ink/75 hover:bg-ink/[0.06] hover:text-ink",
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    {tr(label)}
                  </Link>
                );
              })}
            </div>

            {/* new entry + vault mode + theme + sign out */}
            <div className="mt-4 border-t border-line pt-4">
              <button
                onClick={() => {
                  onClose();
                  openEntry();
                }}
                className="entry-btn flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl text-[0.9375rem] font-semibold shadow-entry"
              >
                <Plus className="h-4 w-4" aria-hidden strokeWidth={2.5} />
                {tr("New entry")}
              </button>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-ink/70">{tr("Vault Mode")}</span>
              <VaultModeToggle />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-ink/70">{tr("Theme")}</span>
              <ThemeToggle />
            </div>
            <div className="mt-3">
              <button
                onClick={signOut}
                className="flex min-h-12 w-full items-center gap-3 rounded-2xl bg-paper px-4 text-sm text-ink/80 transition-colors hover:text-expense"
              >
                <LogOut className="h-4 w-4" aria-hidden />
                {tr("Sign out")}
                {email && <span className="ml-auto truncate text-xs text-ink/40">{email}</span>}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
