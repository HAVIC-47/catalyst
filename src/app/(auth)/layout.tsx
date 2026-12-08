import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";
import { SkyWeek } from "@/components/brand/sky-week";

// Sign in, sign up and password pages: the deep-indigo panel with a sample week of
// skies on computers, the form on its own on phones.
// Sign-in pages stay out of search results; the landing page is the one to find.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <aside className="slate relative hidden flex-col justify-between overflow-hidden p-10 lg:flex xl:p-14">
        <Link href="/" className="flex items-center gap-3">
          <Logo size={34} tone="onDark" />
          <span className="font-display text-2xl font-semibold tracking-tight text-white">Catalyst</span>
        </Link>
        <div className="max-w-xl">
          <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight text-white xl:text-5xl">
            Every day has its own sky.
          </h2>
          <p className="mt-3 max-w-md text-lg text-[rgb(var(--c-on-slate)/0.75)]">
            Log what you spend and how the day felt. Catalyst shows you where the two meet.
          </p>
          <SkyWeek className="mt-10" onSlate />
          <p className="mt-3 text-sm text-[rgb(var(--c-on-slate)/0.6)]">Sample week. The red ring marks a low mood with a big spend.</p>
        </div>
        <nav aria-label="Legal" className="flex gap-5 text-sm text-[rgb(var(--c-on-slate)/0.65)]">
          <Link href="/privacy" className="hover:text-white">Privacy</Link>
          <Link href="/terms" className="hover:text-white">Terms</Link>
        </nav>
      </aside>

      <div className="flex min-h-dvh flex-col">
        <header className="flex items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5 lg:invisible">
            <Logo size={30} />
            <span className="font-display text-xl font-semibold tracking-tight text-ink">Catalyst</span>
          </Link>
          <ThemeToggle />
        </header>
        <main className="flex flex-1 items-center justify-center px-4 pb-12 pt-4 sm:px-8">{children}</main>
      </div>
    </div>
  );
}
