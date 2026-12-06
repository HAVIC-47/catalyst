// The Catalyst logo: the light picture on the light theme, the dark one on the
// dark theme. On the rain-slate rail it always uses the dark-ground picture.
// (The favicon follows the system setting instead — public/icon.svg.)
import { cn } from "@/lib/utils";

export function Logo({ size = 28, className, tone = "auto" }: { size?: number; className?: string; tone?: "auto" | "onDark" }) {
  return (
    <span aria-hidden className={cn("inline-block shrink-0", className)} style={{ width: size, height: size }}>
      {tone === "onDark" ? (
        <img src="/brand/mark-dark.png" alt="" width={size} height={size} className="block" />
      ) : (
        <>
          <img src="/brand/mark-light.png" alt="" width={size} height={size} className="block dark:hidden" />
          <img src="/brand/mark-dark.png" alt="" width={size} height={size} className="hidden dark:block" />
        </>
      )}
    </span>
  );
}
