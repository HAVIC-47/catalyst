import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";

// The landing's masthead: logo and name on the left, account links on the right, ruled below.
export function SpreadNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-[120rem] items-center justify-between px-5 py-3 sm:px-10 lg:px-16 2xl:px-24">
        <Link href="/" className="flex items-center gap-3" aria-label="Catalyst home">
          <Logo size={30} />
          <span className="lp-display text-[1.7rem] leading-none text-ink">Catalyst</span>
        </Link>
        <nav className="flex items-center gap-1.5 sm:gap-3" aria-label="Account">
          <ThemeToggle />
          <Link
            href="/login?from=landing"
            className="lp-cap hidden min-h-[44px] items-center px-3 text-ink/80 transition-colors hover:text-ink sm:inline-flex"
          >
            Log in
          </Link>
          <Link href="/signup?from=landing" className="lp-btn !min-h-[44px] !px-5">
            Sign up
          </Link>
        </nav>
      </div>
    </header>
  );
}
