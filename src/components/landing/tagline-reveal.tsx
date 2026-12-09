"use client";

import { useEffect, useRef } from "react";

// The landing's one reveal: a large tagline whose words turn from muted to full ink,
// one at a time, as they cross a line 70% down the screen. Words render fully inked
// on the server, so the text reads with scripting off; reduced motion leaves them so.
export function TaglineReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.7;
      for (const w of words) w.dataset.on = w.getBoundingClientRect().top < line ? "1" : "0";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("scroll", onScroll, { passive: true });
      else window.removeEventListener("scroll", onScroll);
      update();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
    // The words change with the language, so the reveal is set up again for the new text.
  }, [text]);

  return (
    <p ref={ref} className={`lp-tagline ${className ?? ""}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w data-on="1">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
