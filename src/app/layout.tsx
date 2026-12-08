import type { Metadata } from "next";
import { Anek_Bangla, Hind_Siliguri } from "next/font/google";
import { Heartbeat } from "@/components/system/heartbeat";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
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

// What search engines and link previews read. Pages set their own title through the
// template; the landing page sets the full one. Search Console's HTML-tag check reads
// GOOGLE_SITE_VERIFICATION (set it in Vercel, then press Verify).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s — ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["Catalyst", "Catalyst Hishab", "hishab app", "money tracker", "mood tracker", "expense tracker Bangladesh", "bKash", "Nagad", "dhar", "বাংলা"],
  category: "finance",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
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
  themeColor: "#181818",
};

// Dark ships by default in the server-rendered HTML (class="dark"); this runs
// before paint and only removes it when the user explicitly chose light. It also
// points the browser-chrome color (theme-color meta) at the active theme; the
// colors match THEME_COLOR in theme-toggle.tsx.
const themeInit = `(function(){try{var light=localStorage.getItem('theme')==='light';if(light){document.documentElement.classList.remove('dark')}var set=function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',light?'#E0F1FC':'#181818')};set();document.addEventListener('DOMContentLoaded',set)}catch(e){}})();`;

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
