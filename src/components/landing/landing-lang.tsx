"use client";

// The landing's language. The server and the first client render are English (so the
// HTML search engines read is English and hydration matches); right after, the language
// this browser used last is applied, and the nav's toggle switches it. It is the same
// "lang" the login page and the app read, so the choice follows the visitor in.
import { createContext, useContext, type ReactNode } from "react";
import { useStoredLang } from "@/components/features/lang-toggle";
import type { Lang } from "@/lib/i18n";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

export function LandingLangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useStoredLang();
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

/** The current language and its setter. Calling it also re-renders the component when the language changes, so its tr() calls follow. */
export const useLandingLang = () => useContext(Ctx);
