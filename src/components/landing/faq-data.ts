// The landing page's questions, used twice: as the visible FAQ and as FAQPage structured
// data. Written for people first; they also carry the names people search for
// (Catalyst, Catalyst Hishab, catalyst-hishab, money tracker, mood tracker) in plain
// sentences. Every answer describes what the app really does.
export interface Faq {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

export const FAQ: Faq[] = [
  {
    q: "What is Catalyst?",
    a: "Catalyst, also called Catalyst Hishab, is a free money and mood tracker. You log what you spend or earn and how the day felt, and Catalyst shows how your mood and your money move together.",
  },
  {
    q: "Is Catalyst a money tracker or a mood tracker?",
    a: "Both. Catalyst is an expense tracker, a budget app and a mood diary in one. Every day carries your money and your mood, so you can see whether low days cost you more.",
  },
  {
    q: "Is Catalyst free?",
    a: "Yes. Catalyst is free to use on the web and on Android, with one account for both.",
  },
  {
    q: "Does Catalyst work with bKash, Nagad and cash?",
    a: "Yes. Keep a wallet for cash, bKash, Nagad or a bank account, see each balance, and move money between them. Amounts are in taka by default.",
  },
  {
    q: "Can I use Catalyst in Bangla?",
    a: "Yes. The whole app works in English and বাংলা, and you can switch language at any time in Settings.",
  },
  {
    q: "What else can Catalyst keep track of?",
    a: "Budgets, savings goals, bills and recurring payments, dhar (money you owe or are owed), zakat, a journal, and to-do and to-buy lists. You can also scan a memo or receipt to add entries.",
  },
  {
    q: "Where do I find Catalyst?",
    a: "Open catalyst-hishab.vercel.app in any browser, or install the Android app. An entry made on your phone shows up on the web too.",
  },
  {
    q: "Is my data private?",
    a: "Your entries stay in your own account. The privacy policy explains what Catalyst keeps, why, and how to delete your account.",
    link: { href: "/privacy", label: "Read the privacy policy" },
  },
];
