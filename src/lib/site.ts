// The site's public identity, in one place: the address search engines index and the
// words they show. Set NEXT_PUBLIC_SITE_URL when a custom domain is added; the
// canonical links, the sitemap, robots.txt and the share image all follow it.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://catalyst-hishab.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "Catalyst";
/** Other names people search for; told to Google in the WebSite structured data. */
export const SITE_ALT_NAMES = [
  "Catalyst Hishab",
  "catalyst-hishab",
  "Catalyst money and mood tracker",
  "Catalyst money tracker",
  "Catalyst mood tracker",
  "Catalyst expense tracker",
  "Catalyst budget app",
  "Catalyst Hisab",
  "Catalyst app",
  "ক্যাটালিস্ট হিসাব",
];

/**
 * Search phrases. Google ignores the keywords meta tag (Bing reads it a little); what
 * ranks is visible text, so the same phrases also live in the landing page's FAQ.
 */
export const SITE_KEYWORDS = [
  // The name, and how people spell it
  "Catalyst",
  "Catalyst Hishab",
  "Catalyst Hisab",
  "catalyst-hishab",
  "catalyst hishab app",
  "Catalyst app",
  "Catalyst web app",
  // Catalyst + what it is
  "Catalyst money tracker",
  "Catalyst mood tracker",
  "Catalyst money and mood tracker",
  "Catalyst expense tracker",
  "Catalyst budget app",
  "Catalyst finance app",
  "Catalyst spending tracker",
  "Catalyst mood journal",
  // What it does, in the words people search
  "money and mood tracker",
  "mood and money tracker",
  "mood based expense tracker",
  "mood and spending tracker",
  "emotional spending tracker",
  "spending habits tracker",
  "daily expense tracker",
  "expense tracker",
  "spending tracker",
  "money tracker",
  "mood tracker",
  "mood diary",
  "budget app",
  "personal finance app",
  "income and expense tracker",
  "free expense tracker",
  "free budget app",
  "receipt scanner expense app",
  "savings goal tracker",
  "bill reminder app",
  // Bangladesh
  "hishab app",
  "hisab app",
  "taka hishab app",
  "hisab khata app",
  "expense tracker Bangladesh",
  "budget app Bangladesh",
  "money tracker Bangladesh",
  "bKash expense tracker",
  "Nagad expense tracker",
  "dhar baki app",
  "dhar tracker",
  "zakat calculator",
  // বাংলা
  "ক্যাটালিস্ট হিসাব",
  "হিসাব অ্যাপ",
  "টাকার হিসাব",
  "খরচের হিসাব",
  "দৈনিক খরচের হিসাব",
  "হিসাব খাতা",
  "ধার বাকির হিসাব",
  "মুড ট্র্যাকার",
];

export const SITE_TITLE = "Catalyst — Money and Mood Tracker (Hishab App)";
export const SITE_DESCRIPTION =
  "Catalyst (Catalyst Hishab) is a free money and mood tracker. Log every taka with how the day felt; track cash, bKash, Nagad and dhar, in English or বাংলা.";
