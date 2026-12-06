"use client";

import { usePathname } from "next/navigation";
import { sectionOf } from "@/lib/sections";

/** Wraps the app shell and sets the area accent from the route (see globals.css). */
export function SectionScope({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <div data-sec={sectionOf(pathname)}>{children}</div>;
}
