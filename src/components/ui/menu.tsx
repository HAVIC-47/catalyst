"use client";

// "…" button with a small dropdown of actions. The list renders in a portal at a
// fixed position, so scrolling containers (the board) never clip it. Closes on
// outside click, Escape, scroll, resize, or after a pick.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MoreHorizontal, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ONE_ENGINE, POP_IN, POP_OUT } from "@/components/ui/pop-frame";

export interface MenuItem {
  label: string;
  icon?: LucideIcon;
  onSelect: () => void;
  danger?: boolean;
  disabled?: boolean;
}

export function Menu({ label, items, className }: { label: string; items: MenuItem[]; className?: string }) {
  const [open, setOpen] = useState(false);
  // ox: how far the button's centre sits in from the list's right edge, so the list opens out of it.
  const [pos, setPos] = useState<{ top: number; right: number; ox: number } | null>(null);
  const [mounted, setMounted] = useState(false);
  const still = useReducedMotion();
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useLayoutEffect(() => {
    if (!open || !button.current) return;
    const r = button.current.getBoundingClientRect();
    const right = Math.max(8, window.innerWidth - r.right);
    setPos({ top: r.bottom + 4, right, ox: window.innerWidth - right - (r.left + r.width / 2) });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!list.current?.contains(t) && !button.current?.contains(t)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);
    // Move focus into the list so it can be used from the keyboard.
    list.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [open, pos]);

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink/45 transition-colors hover:bg-ink/[0.05] hover:text-ink",
          open && "bg-ink/[0.05] text-ink",
          className,
        )}
      >
        <MoreHorizontal className="h-4 w-4" aria-hidden />
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && pos && (
              <motion.div
                ref={list}
                role="menu"
                aria-label={label}
                style={{ top: pos.top, right: pos.right, transformOrigin: `calc(100% - ${pos.ox}px) -6px` }}
                initial={still ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1, transition: { opacity: { duration: 0.12, ease: POP_OUT }, scale: { duration: 0.18, ease: POP_OUT } } }}
                exit={{ opacity: 0, scale: still ? 1 : 0.94, transition: { duration: 0.1, ease: POP_IN } }}
                {...ONE_ENGINE}
                className="card fixed z-50 min-w-[176px] p-1"
              >
                {items.map(({ label: text, icon: Icon, onSelect, danger, disabled }) => (
                  <button
                    key={text}
                    type="button"
                    role="menuitem"
                    disabled={disabled}
                    onClick={() => {
                      setOpen(false);
                      onSelect();
                    }}
                    className={cn(
                      "flex min-h-[38px] w-full cursor-pointer items-center gap-2.5 rounded-md px-2.5 text-left text-sm transition-colors disabled:cursor-default disabled:opacity-35",
                      danger ? "text-expense hover:bg-expense/10" : "text-ink/80 hover:bg-ink/[0.05] hover:text-ink",
                    )}
                  >
                    {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden />}
                    {text}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
