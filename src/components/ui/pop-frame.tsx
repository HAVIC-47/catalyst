"use client";

// The shell every dialog and sheet sits in: a dimmed backdrop and a full-screen stage
// that holds the panel. The stage grows out of the point that was clicked and shrinks
// back into it on close, so a popup reads as the control opening, not as a window that
// appeared. Scaling the stage about a viewport point needs no measuring: every panel
// inside moves the same way, wherever it lands.
//
// Use it inside an <AnimatePresence> (the exit animation needs one):
//   <AnimatePresence>{open && <PopFrame onClose={close}><div role="dialog">…</div></PopFrame>}</AnimatePresence>
import { useState, type ReactNode } from "react";
import { cubicBezier, motion, useReducedMotion } from "framer-motion";
import { popOrigin, type PopOrigin } from "@/lib/pop-origin";
import { cn } from "@/lib/utils";

export const POP_OUT = cubicBezier(0.22, 1, 0.36, 1); // decelerates into place
export const POP_IN = cubicBezier(0.4, 0, 1, 1); // accelerates away
const OUT = POP_OUT;
const IN = POP_IN;

/**
 * Spread this on every motion element that animates opacity next to scale or position.
 * Framer hands opacity to the browser's own animation engine and keeps the rest in JS; when
 * the two finish at different moments the opacity snaps back to its resting value for one
 * frame (a visible blink at the end of an open, and a flash at the end of a close). An
 * `onUpdate` handler keeps every value on the one engine.
 */
export const ONE_ENGINE = { onUpdate: () => {} };

export function PopFrame({
  onClose,
  variant = "window",
  className = "items-start p-4 sm:pt-[8vh]",
  z = "z-50",
  children,
}: {
  onClose: () => void;
  /** "window": scales out of the click. "sheet": rises from the bottom edge, pivoting on the click. */
  variant?: "window" | "sheet";
  /** Where the panel sits in the stage (alignment, padding). */
  className?: string;
  z?: string;
  children: ReactNode;
}) {
  // Taken once, as the popup mounts, so it closes back into the point it opened from.
  const [origin] = useState<PopOrigin | null>(() => popOrigin());
  const still = useReducedMotion();
  const sheet = variant === "sheet";

  const initial = still ? { opacity: 0 } : sheet ? { y: "100%", scale: 0.94 } : { opacity: 0, scale: 0.78 };
  const show = still
    ? { opacity: 1, transition: { duration: 0.12, ease: OUT } }
    : sheet
      ? { y: 0, scale: 1, transition: { duration: 0.3, ease: OUT } }
      : { opacity: 1, scale: 1, transition: { opacity: { duration: 0.14, ease: OUT }, scale: { duration: 0.28, ease: OUT } } };
  const hide = still
    ? { opacity: 0, transition: { duration: 0.1, ease: IN } }
    : sheet
      ? { y: "100%", scale: 0.94, transition: { duration: 0.22, ease: IN } }
      : { opacity: 0, scale: 0.9, transition: { opacity: { duration: 0.14, ease: IN }, scale: { duration: 0.16, ease: IN } } };

  return (
    <>
      <motion.div
        className={cn("fixed inset-0 bg-ink/40 backdrop-blur-xs", z)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: OUT }}
        {...ONE_ENGINE}
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        className={cn("fixed inset-0 flex justify-center overflow-y-auto", z, className)}
        style={{ transformOrigin: origin ? `${origin.x}px ${origin.y}px` : sheet ? "50% 100%" : "50% 30%" }}
        initial={initial}
        animate={show}
        exit={hide}
        {...ONE_ENGINE}
        // The empty part of the stage is the backdrop, as far as the user can tell.
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
