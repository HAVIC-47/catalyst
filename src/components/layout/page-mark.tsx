import type { LucideIcon } from "lucide-react";

/** A page title's icon: a solid chip in the area's accent hue (see globals.css, [data-sec]). */
export function PageMark({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber text-[rgb(var(--c-on-accent-2))] sm:h-11 sm:w-11" aria-hidden>
      <Icon className="h-5 w-5" strokeWidth={2} />
    </span>
  );
}
