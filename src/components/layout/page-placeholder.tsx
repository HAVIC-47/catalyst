import type { LucideIcon } from "lucide-react";
import { tr } from "@/lib/i18n";

export function PagePlaceholder({
  kicker,
  title,
  accent,
  blurb,
  icon: Icon,
}: {
  kicker: string;
  title: string;
  accent: string;
  blurb: string;
  icon: LucideIcon;
}) {
  return (
    <div className="mx-auto max-w-[90rem] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pt-7">
      <div className="mb-6">
        <div className="label mb-2">{kicker}</div>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
          {title} <span className="font-normal text-ink/55">{accent}</span>
        </h1>
      </div>
      <div className="card flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-ink/[0.02]">
          <Icon className="h-6 w-6 text-amber" aria-hidden />
        </div>
        <h2 className="font-display text-2xl font-semibold text-ink">{tr("Coming next")}</h2>
        <p className="mt-2 max-w-sm text-sm text-ink/45">{blurb}</p>
      </div>
    </div>
  );
}
