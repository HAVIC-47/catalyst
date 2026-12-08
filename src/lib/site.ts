// The site's public identity, in one place: the address search engines index and the
// words they show. Set NEXT_PUBLIC_SITE_URL when a custom domain is added; the
// canonical links, the sitemap, robots.txt and the share image all follow it.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://catalyst-hishab.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "Catalyst";
/** Other names people search for; told to Google in the WebSite structured data. */
export const SITE_ALT_NAMES = ["Catalyst Hishab", "Catalyst money and mood tracker"];

export const SITE_TITLE = "Catalyst — Money and Mood Tracker (Hishab App)";
export const SITE_DESCRIPTION =
  "Catalyst is a free money and mood tracker. Log every taka with how the day felt; track cash, bKash, Nagad and dhar, in English or বাংলা, on the web and Android.";
