// The landing page's questions, used twice: as the visible FAQ and as FAQPage structured
// data. Written for people first; they also carry the names people search for
// (Catalyst, Catalyst Hishab, catalyst-hishab, money tracker, mood tracker) in plain
// sentences. Every answer describes what the app really does.
//
// faq() builds the list at call time, so each question and answer goes through tr() and
// follows the page's language. The structured data calls it on the server, where the
// language is always English.
import { tr } from "@/lib/i18n";

export interface Faq {
  q: string;
  a: string;
  link?: { href: string; label: string };
  /** Set for a question written in another language than the page, e.g. "bn". */
  lang?: string;
}

export function faq(): Faq[] {
  return [
    {
      q: tr("What is Catalyst?"),
      a: tr("Catalyst, also called Catalyst Hishab, is a free money and mood tracker. You log what you spend or earn and how the day felt, and Catalyst shows how your mood and your money move together."),
    },
    {
      q: tr("Is Catalyst a money tracker or a mood tracker?"),
      a: tr("Both. Catalyst is an expense tracker, a budget app and a mood diary in one. Every day carries your money and your mood, so you can see whether low days cost you more."),
    },
    {
      q: tr("Is Catalyst a daily expense tracker?"),
      a: tr("Yes. Catalyst works as a daily expense tracker and spending tracker: add an expense or income in a few taps, give it a category and a wallet, and see your spending by day, week, month or year."),
    },
    {
      q: tr("Can Catalyst help with emotional spending?"),
      a: tr("That is what the mood tracking is for. Each day holds both what you spent and how you felt, so Catalyst shows whether you spend more on stressed or low days and helps you notice emotional spending and impulse buys."),
    },
    {
      q: tr("Can I use Catalyst as a mood journal?"),
      a: tr("Yes. Tap one of five faces each day to keep a simple mood diary, and write notes in the journal. Over time you see your mood history next to your money."),
    },
    {
      q: tr("Is Catalyst free?"),
      a: tr("Yes. Catalyst is free to use on the web and on Android, with one account for both."),
    },
    {
      q: tr("Can Catalyst read a paper memo or receipt?"),
      a: tr("Yes. Take or upload a photo of a memo or receipt, or a screenshot of your notes, and Catalyst turns its lines into entries. It reads Bengali and English, printed or handwritten. You check every line before anything is saved."),
    },
    {
      q: tr("Does Catalyst work with bKash, Nagad and cash?"),
      a: tr("Yes. Keep a wallet for cash, bKash, Nagad or a bank account, see each balance, and move money between them. Amounts are in taka by default."),
    },
    {
      q: tr("Can I use Catalyst in Bangla?"),
      a: tr("Yes. The whole app works in English and বাংলা, and you can switch language at any time in Settings."),
    },
    {
      q: tr("Is Catalyst made for Bangladesh?"),
      a: tr("Yes. Catalyst is a budget app and personal finance tracker built for how money moves in Bangladesh: taka by default, bKash and Nagad wallets, dhar and baki, zakat, and the whole app in বাংলা."),
    },
    {
      q: tr("Can Catalyst keep a hisab khata for dhar and baki?"),
      a: tr("Yes. Record money you lent or borrowed, see who owes whom at a glance, and get a nudge when a payback is late. It is a hisab khata that lives on your phone and the web."),
    },
    {
      q: "ক্যাটালিস্ট হিসাব কী?",
      a: "ক্যাটালিস্ট হিসাব একটি ফ্রি টাকার হিসাব আর মুড ট্র্যাকার অ্যাপ। প্রতিদিনের খরচ ও আয়, বিকাশ, নগদ আর ক্যাশের হিসাব, ধার-বাকি, আর দিনটা কেমন গেল, সব এক জায়গায় লিখে রাখুন। ওয়েবে আর অ্যান্ড্রয়েডে চলে, বাংলা ও ইংরেজিতে।",
      lang: "bn",
    },
    {
      q: tr("What else can Catalyst keep track of?"),
      a: tr("Budgets, savings goals, bills and recurring payments, dhar (money you owe or are owed), zakat, a journal, and to-do and to-buy lists. You can also scan a memo or receipt to add entries."),
    },
    {
      q: tr("Where do I find Catalyst?"),
      a: tr("Open catalyst-hishab.vercel.app in any browser, or install the Android app. An entry made on your phone shows up on the web too."),
    },
    {
      q: tr("Is my data private?"),
      a: tr("Your entries stay in your own account. The privacy policy explains what Catalyst keeps, why, and how to delete your account."),
      link: { href: "/privacy", label: tr("Read the privacy policy") },
    },
  ];
}

/** The English list, for the page's structured data. */
export const FAQ: Faq[] = faq();
