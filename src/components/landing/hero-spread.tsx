import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Spread } from "./spread";
import { MonthChart } from "./month-chart";

// Spread one: the month poses on the left page, the headline answers on the right.
export function HeroSpread() {
  return (
    <Spread
      flip
      className="border-t-0"
      left={<MonthChart />}
      right={
        <div className="flex h-full flex-col justify-center">
          <h1 className="lp-display lp-rise text-[clamp(3rem,7.4vw,6rem)] text-ink">
            Money
            <br />
            <em className="ml-[0.6em] inline-block">meets mood.</em>
          </h1>
          <div className="mt-8 h-[2px] w-14 bg-amber" aria-hidden />
          <p className="lp-rise mt-6 max-w-xl text-lg leading-relaxed text-ink/80 [animation-delay:0.15s] sm:text-xl">
            Catalyst writes the day&rsquo;s mood beside every taka you log, so you can see which days a low mood quietly
            drained your wallet.
          </p>
          <div className="lp-rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:0.3s]">
            <Link href="/signup?from=landing" className="lp-btn">
              Start tracking free
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/login?from=landing" className="lp-link text-[15px] font-semibold text-ink">
              I have an account
            </Link>
          </div>
          <p className="mt-8 text-sm text-ink/70">Free to use. Private to your account. In taka, English and বাংলা.</p>
        </div>
      }
    />
  );
}
