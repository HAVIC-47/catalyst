import type { Metadata } from "next";
import { Anek_Bangla, Hind_Siliguri } from "next/font/google";
import { Heartbeat } from "@/components/system/heartbeat";
import "./globals.css";

// Anek Bangla: numbers and headings (variable weight and width). Hind Siliguri:
// the interface. Both draw Bangla and Latin, so either language reads in one voice.
const anek = Anek_Bangla({
  subsets: ["latin", "bengali"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-anek",
});
const hind = Hind_Siliguri({
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
});

export const metadata: Metadata = {
  title: "Catalyst — Mood & Money",
  description:
    "An honest ledger that maps every taka against how the day actually felt.",
  // The tab icon follows the system's light/dark setting: icon.svg holds both
  // logos; favicon.ico (the light one) is for browsers without SVG icons.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D0F16",
};

// Dark ships by default in the server-rendered HTML (class="dark"); this runs
// before paint and only removes it when the user explicitly chose light. It also
// points the browser-chrome color (theme-color meta) at the active theme; the
// colors match THEME_COLOR in theme-toggle.tsx.
const themeInit = `(function(){try{var light=localStorage.getItem('theme')==='light';if(light){document.documentElement.classList.remove('dark')}var set=function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',light?'#F4F5F9':'#0D0F16')};set();document.addEventListener('DOMContentLoaded',set)}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${anek.variable} ${hind.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="font-sans antialiased">
        <Heartbeat />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
