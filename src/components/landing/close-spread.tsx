import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Spread } from "./spread";

// The close breaks the page's rhythm once: the line to remember runs across the seam at the
// largest size on the page, then the last spread is the way in.
export function CloseSpread() {
  return (
    <>
      <section className="border-t border-line">
        <div className="mx-auto max-w-[120rem] px-5 py-20 sm:px-10 lg:px-16 2xl:px-24 lg:py-28">
          <blockquote>
            <p className="lp-display max-w-6xl text-[clamp(2.8rem,8vw,6rem)] text-ink">
              Most trackers count taka. <em>Catalyst counts you.</em>
            </p>
          </blockquote>
        </div>
      </section>
      <Spread
        left={
          <div className="flex h-full flex-col justify-center">
            <h2 className="lp-display text-[clamp(2.4rem,5vw,4rem)] text-ink">
              Start the
              <br />
              <em>honest</em> ledger.
            </h2>
            <div className="mt-8 h-[2px] w-14 bg-amber" aria-hidden />
          </div>
        }
        right={
          <div className="flex h-full flex-col justify-center">
            <p className="max-w-xl text-lg leading-relaxed text-ink/80">
              Free, private, and in taka from day one. Just an email and a password, no card.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/signup?from=landing" className="lp-btn">
                Create account
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/login?from=landing" className="lp-link text-[15px] font-semibold text-ink">
                Log in
              </Link>
            </div>
          </div>
        }
      />
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[120rem] flex-col items-center justify-between gap-3 px-5 py-8 sm:flex-row sm:px-10 lg:px-16 2xl:px-24">
        <div className="flex items-center gap-3">
          <Logo size={26} />
          <span className="lp-display text-[1.4rem] leading-none text-ink">Catalyst</span>
        </div>
        <div className="flex flex-col items-center gap-x-8 gap-y-2 text-sm text-ink/70 sm:flex-row">
          <p>Your data stays in your account, locked to you with row-level security.</p>
          <nav aria-label="Legal" className="flex items-center gap-6">
            <Link href="/privacy" className="lp-link text-ink">
              Privacy
            </Link>
            <Link href="/terms" className="lp-link text-ink">
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
