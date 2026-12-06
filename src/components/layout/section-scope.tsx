"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { sectionOf } from "@/lib/sections";

/**
 * Wraps the app shell and sets the area (its light and its accent, see globals.css)
 * from the route. The wrapper carries it for the first paint; <html> carries it too,
 * so the page behind an overscroll and every popup portalled into <body> match.
 */
export function SectionScope({ children }: { children: React.ReactNode }) {
  const sec = sectionOf(usePathname());

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-sec", sec);
    return () => root.removeAttribute("data-sec");
  }, [sec]);

  return (
    <div data-sec={sec} className="min-h-dvh bg-paper">
      {children}
    </div>
  );
}
