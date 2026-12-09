import type { Metadata } from "next";
import "@/components/landing/landing.css";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingBody } from "@/components/landing/landing-body";
import { LandingLangProvider } from "@/components/landing/landing-lang";
import { FAQ } from "@/components/landing/faq-data";
import { SITE_ALT_NAMES, SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

// Public landing: the proxy allows it for anyone, signed in or not. One hue per idea:
// a near-black panel for the money, coral for the action, pastel tiles for each feature.
// The page itself (landing-body.tsx) is a client component so its text can follow the
// nav's English / বাংলা button; it still renders here on the server, in English.

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

// Structured data: tells search engines the site is called Catalyst (and what else
// people call it), that it is a free finance app for the web and Android, and which
// logo is its own. The site name Google shows comes from the WebSite entry.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: SITE_ALT_NAMES,
      description: SITE_DESCRIPTION,
      inLanguage: ["en", "bn"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/brand/mark-light.png`,
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      alternateName: SITE_ALT_NAMES[0],
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web, Android",
      inLanguage: ["en", "bn"],
      featureList: [
        "Money and mood tracker: log each day's spending with how the day felt",
        "Daily expense and income tracker with categories",
        "Wallets for cash, bKash, Nagad and bank",
        "Dhar and baki (money lent and borrowed) with payback reminders",
        "Budgets, savings goals, bills and recurring payments",
        "Zakat calculator",
        "Scan a memo or receipt to add entries",
        "Mood journal",
        "English and Bangla",
      ],
      keywords: SITE_KEYWORDS.join(", "),
      offers: { "@type": "Offer", price: "0", priceCurrency: "BDT" },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

export default function LandingPage() {
  return (
    <LandingLangProvider>
      <div className="min-h-dvh">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <LandingNav />
        <LandingBody />
      </div>
    </LandingLangProvider>
  );
}
