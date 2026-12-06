// The app's areas. Each has its own accent hue (globals.css, [data-sec]), so a page
// is coloured by what it is for: Daily (indigo), Money (teal), Plans (magenta) and
// Settings (grey). The app shell sets data-sec from the route; the sidebar sets it
// per group.
export type Section = "daily" | "money" | "plans" | "settings";

const MONEY = ["/app/wallets", "/app/budgets", "/app/goals", "/app/bills", "/app/recurring", "/app/dhar"];
const PLANS = ["/app/challenges", "/app/zakat", "/app/todo", "/app/shopping"];

export function sectionOf(pathname: string): Section {
  if (pathname.startsWith("/app/settings")) return "settings";
  if (MONEY.some((p) => pathname.startsWith(p))) return "money";
  if (PLANS.some((p) => pathname.startsWith(p))) return "plans";
  return "daily";
}
