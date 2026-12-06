"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Vault, Info } from "lucide-react";
import { useAppData } from "@/hooks/use-app-data";
import { cn, formatCurrency } from "@/lib/utils";
import { ONE_ENGINE, POP_IN, POP_OUT } from "@/components/ui/pop-frame";
import { tr } from "@/lib/i18n";

// Toggle for Vault Mode: when on, every income adds to the savings pool and every
// expense draws from it. The info dot (hover, focus or tap) explains it in plain words.
export function VaultModeToggle() {
  const { vaultMode, setVaultMode } = useAppData();
  const [tip, setTip] = useState(false);
  const [pinned, setPinned] = useState(false); // opened by a tap: stays until tapped away
  const box = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    if (!pinned) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) {
        setPinned(false);
        setTip(false);
      }
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinned(false);
        setTip(false);
      }
    };
    window.addEventListener("pointerdown", away);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("pointerdown", away);
      window.removeEventListener("keydown", esc);
    };
  }, [pinned]);

  const open = tip || pinned;

  return (
    <div className="flex items-center gap-2">
      {/* Info: hover, focus or tap */}
      <div ref={box} className="relative flex items-center">
        <button
          type="button"
          aria-label={tr("What is Vault Mode?")}
          aria-expanded={open}
          onMouseEnter={() => setTip(true)}
          onMouseLeave={() => setTip(false)}
          onFocus={() => setTip(true)}
          onBlur={() => !pinned && setTip(false)}
          onClick={() => setPinned((v) => !v)}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-ink/40 transition-colors hover:text-ink/70"
        >
          <Info className="h-3.5 w-3.5" aria-hidden />
        </button>
        <AnimatePresence>
          {open && (
            // Opens out of the info dot: its centre is 14px in from the card's right edge.
            <motion.div
              role="tooltip"
              style={{ transformOrigin: "calc(100% - 14px) -6px" }}
              initial={still ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1, transition: { opacity: { duration: 0.12, ease: POP_OUT }, scale: { duration: 0.2, ease: POP_OUT } } }}
              exit={{ opacity: 0, scale: still ? 1 : 0.95, transition: { duration: 0.1, ease: POP_IN } }}
              {...ONE_ENGINE}
              className="card absolute right-0 top-8 z-30 w-72 max-w-[calc(100vw-2rem)] p-4 text-left text-xs leading-relaxed text-ink/70 shadow-card"
            >
              <div className="mb-2 font-semibold text-ink">{tr("Vault Mode, simply")}</div>
              <p>{tr("It changes how your savings are counted.")}</p>
              <ul className="mt-2 space-y-1.5">
                <li>
                  <span className="font-semibold text-ink/85">{tr("Off:")}</span>{" "}
                  {tr("Savings is only the money you put in on the Saving tab.")}
                </li>
                <li>
                  <span className="font-semibold text-amber">{tr("On:")}</span>{" "}
                  {tr("Whatever you don't spend counts as savings. Income goes in, expenses come out.")}
                </li>
              </ul>
              <p className="mt-2 rounded-lg bg-ink/[0.04] px-2.5 py-2 font-mono text-xs text-ink/70">
                {tr("Earn {a}, spend {b} → savings {c}", {
                  a: formatCurrency(10000),
                  b: formatCurrency(7000),
                  c: formatCurrency(3000),
                })}
              </p>
              <p className="mt-2 text-ink/50">{tr("Only the savings numbers change. Your entries stay the same.")}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Switch */}
      <button
        type="button"
        role="switch"
        aria-checked={vaultMode}
        aria-label={tr("Vault Mode")}
        onClick={() => setVaultMode(!vaultMode)}
        className={cn(
          "flex cursor-pointer items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-200",
          vaultMode
            ? "border-amber/50 bg-amber/[0.1] text-amber"
            : "border-line text-ink/50 hover:text-ink/75",
        )}
      >
        <Vault className="h-3.5 w-3.5" aria-hidden />
        {tr("Vault")}
        <span
          className={cn(
            "relative h-3.5 w-6 rounded-full transition-colors",
            vaultMode ? "bg-amber/70" : "bg-ink/20",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-2.5 w-2.5 rounded-full bg-card shadow-xs transition-all",
              vaultMode ? "left-3" : "left-0.5",
            )}
          />
        </span>
      </button>
    </div>
  );
}
