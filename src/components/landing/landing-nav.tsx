import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";

// A floating pill, off the top edge, over a blurred surface.
export function LandingNav() {
  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full bg-card/85 py-2 pl-4 pr-2 shadow-card backdrop-blur-lg">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo size={28} />
          <span className="font-display text-lg font-semibold tracking-tight text-ink">Catalyst</span>
        </Link>
        <nav aria-label="Page" className="hidden items-center gap-1 text-sm font-medium text-ink/70 md:flex">
          <a href="#how" className="rounded-full px-3.5 py-2 transition-colors hover:bg-ink/[0.05] hover:text-ink">
            How it works
          </a>
          <a href="#features" className="rounded-full px-3.5 py-2 transition-colors hover:bg-ink/[0.05] hover:text-ink">
            Features
          </a>
          <a href="#faq" className="rounded-full px-3.5 py-2 transition-colors hover:bg-ink/[0.05] hover:text-ink">
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link
            href="/login?from=landing"
            className="hidden min-h-10 items-center rounded-full px-4 text-sm font-medium text-ink/75 transition-colors hover:text-ink sm:inline-flex"
          >
            Log in
          </Link>
          <Link
            href="/signup?from=landing"
            className="entry-btn inline-flex min-h-10 items-center rounded-full px-5 text-sm font-semibold"
          >
            Start free
          </Link>
        </div>
      </div>
    </header>
  );
}
