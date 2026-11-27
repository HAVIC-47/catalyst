import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Two facing pages on one seam. On phones the pages stack and the seam is a rule.
 *  `flip` puts the right page first on phones (headline before picture). */
export function Spread({
  left,
  right,
  className,
  flip = false,
  id,
}: {
  left: ReactNode;
  right: ReactNode;
  className?: string;
  flip?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={cn("relative border-t border-line", className)}>
      <div className="relative mx-auto grid max-w-[120rem] lg:grid-cols-2">
        <div className="lp-seam hidden lg:block" aria-hidden />
        <div className={cn("px-5 py-12 sm:px-10 lg:px-16 2xl:px-24 lg:py-20", flip && "order-2 border-t border-line lg:order-1 lg:border-t-0")}>
          {left}
        </div>
        <div className={cn("px-5 py-12 sm:px-10 lg:px-16 2xl:px-24 lg:py-20", flip ? "order-1 lg:order-2" : "border-t border-line lg:border-t-0")}>
          {right}
        </div>
      </div>
    </section>
  );
}
