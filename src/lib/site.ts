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
  "Catalyst app",
];

/**
 * Search phrases. Google ignores the keywords meta tag (Bing reads it a little); what
 * ranks is visible text, so the same phrases also live in the landing page's FAQ.
 */
export const SITE_KEYWORDS = [
  "Catalyst",
  "Catalyst Hishab",
  "catalyst-hishab",
  "Catalyst app",
  "Catalyst money tracker",
  "Catalyst mood tracker",
  "Catalyst money and mood tracker",
  "Catalyst expense tracker",
  "Catalyst budget app",
  "Catalyst finance app",
  "money and mood tracker",
  "mood and money tracker",
  "mood based expense tracker",
  "hishab app",
  "taka hishab app",
  "expense tracker Bangladesh",
  "budget app Bangladesh",
  "bKash expense tracker",
  "Nagad expense tracker",
  "dhar tracker",
  "zakat calculator",
  "হিসাব অ্যাপ",
  "টাকার হিসাব",
];

export const SITE_TITLE = "Catalyst — Money and Mood Tracker (Hishab App)";
export const SITE_DESCRIPTION =
  "Catalyst (Catalyst Hishab) is a free money and mood tracker. Log every taka with how the day felt; track cash, bKash, Nagad and dhar, in English or বাংলা.";
