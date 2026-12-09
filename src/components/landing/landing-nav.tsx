"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Languages, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";
import { useLandingLang } from "@/components/landing/landing-lang";
import { tr } from "@/lib/i18n";

// A floating pill, off the top edge, over a blurred surface. The links mark the section
// in view; below lg they fold into a menu panel under the pill. The language button
// always sits in the pill (a phone has room for it); below sm the theme button moves
// into the menu to make that room.
const LINKS = [
  { id: "how", label: () => tr("How it works") },
  { id: "features", label: () => tr("Features") },
  { id: "insights", label: () => tr("Insights") },
  { id: "why", label: () => tr("Why Catalyst") },
  { id: "faq", label: () => tr("FAQ") },
] as const;

export function LandingNav() {
  const { lang, setLang } = useLandingLang();
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // The section nearest the middle of the screen is the current one.
  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Escape closes the menu and gives focus back to its button; a wide window closes it too.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onWide = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  const toBangla = lang !== "bn";
  // setLang also remembers the choice in this browser (the login page and the app read it).
  const switchLang = () => setLang(toBangla ? "bn" : "en");

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6">
      <div className="relative mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-2 rounded-full bg-card/85 py-2 pl-4 pr-2 shadow-card backdrop-blur-lg">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <Logo size={28} />
            <span className="font-display text-lg font-semibold tracking-tight text-ink">Catalyst</span>
          </Link>
          <nav aria-label={tr("Page")} className="hidden items-center gap-0.5 text-sm font-medium text-ink/70 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={active === l.id ? "location" : undefined}
                className="rounded-full px-3.5 py-2 transition-colors hover:bg-ink/[0.05] hover:text-ink aria-[current=location]:bg-ink/[0.07] aria-[current=location]:text-ink"
              >
                {l.label()}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <ThemeToggle className="hidden rounded-full sm:inline-flex" />
            <button
              type="button"
              onClick={switchLang}
              lang={toBangla ? "bn" : "en"}
              aria-label={toBangla ? tr("Switch to Bangla") : tr("Switch to English")}
              className="inline-flex h-10 min-w-10 cursor-pointer items-center justify-center gap-1.5 rounded-full px-0 text-sm font-medium text-ink/75 transition-colors hover:bg-ink/[0.05] hover:text-ink sm:px-3"
            >
              <Languages className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">{toBangla ? "বাংলা" : "English"}</span>
            </button>
            <Link
              href="/login?from=landing"
              className="hidden min-h-10 items-center rounded-full px-4 text-sm font-medium text-ink/75 transition-colors hover:text-ink md:inline-flex"
            >
              {tr("Log in")}
            </Link>
            <Link href="/signup?from=landing" className="entry-btn inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-5 text-sm font-semibold">
              {tr("Start free|nav")}
            </Link>
            <button
              ref={button}
              type="button"
              aria-expanded={open}
              aria-controls="lp-menu"
              aria-label={open ? tr("Close menu") : tr("Open menu")}
              onClick={() => setOpen((o) => !o)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink/80 transition-colors hover:bg-ink/[0.05] hover:text-ink lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="lp-menu"
            aria-label={tr("Page menu")}
            className="absolute inset-x-0 top-full mt-2 rounded-3xl bg-card/95 p-2 shadow-card backdrop-blur-lg lg:hidden"
          >
            <ul>
              {LINKS.map((l, i) => (
                <li key={l.id} className="lp-rise" style={{ "--d": `${i * 50}ms` } as CSSProperties}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === l.id ? "location" : undefined}
                    className="flex min-h-12 items-center rounded-2xl px-4 font-display text-lg font-semibold text-ink transition-colors hover:bg-ink/[0.05] aria-[current=location]:bg-ink/[0.07]"
                  >
                    {l.label()}
                  </a>
                </li>
              ))}
              <li className="lp-rise md:hidden" style={{ "--d": `${LINKS.length * 50}ms` } as CSSProperties}>
                <Link
                  href="/login?from=landing"
                  className="flex min-h-12 items-center rounded-2xl px-4 font-display text-lg font-semibold text-ink/80 transition-colors hover:bg-ink/[0.05]"
                >
                  {tr("Log in")}
                </Link>
              </li>
              <li className="lp-rise flex min-h-12 items-center justify-between rounded-2xl px-4 sm:hidden" style={{ "--d": `${(LINKS.length + 1) * 50}ms` } as CSSProperties}>
                <span className="font-display text-lg font-semibold text-ink/80">{tr("Toggle theme")}</span>
                <ThemeToggle className="rounded-full" />
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
