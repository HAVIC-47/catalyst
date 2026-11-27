import { Spread } from "./spread";

type Item = { name: string; body: string };

// The rest of the app, set out like the contents page of a magazine: name, then one plain line.
const MONEY: Item[] = [
  { name: "Wallets", body: "Cash, bKash, Nagad and Bank. Transfers between them never count as spending." },
  { name: "Dhar", body: "Money you lent or borrowed, part payments, and a reminder the day before it is due back." },
  { name: "Bills", body: "Tick a bill when you pay it and it lands in the ledger, then moves to its next due date." },
  { name: "Budgets", body: "Monthly limits per category with a bar that fills, and a nudge at 80% and 100%." },
  { name: "Goals", body: "Savings targets you add to, and watch climb." },
  { name: "Journal", body: "Write the day down and track the habits you choose." },
];
const TOOLS: Item[] = [
  { name: "Memo scanner", body: "Photograph a receipt or a screenshot of your notes. You review every line before it saves." },
  { name: "List scanner", body: "A photo of a list becomes tickets on your To-do or To buy board." },
  { name: "Boards", body: "To-do and To buy, with columns you drag by mouse, by touch or from the keyboard." },
  { name: "AI recap", body: "A plain weekly, monthly or yearly read of your money, mood and savings." },
  { name: "Reminders", body: "A gentle “how was today?” in the evening, and notices for bills and budgets." },
  { name: "Language", body: "The whole app in Bangla or English. Taka by default, other currencies in Settings." },
];

function List({ items }: { items: Item[] }) {
  return (
    <dl>
      {items.map((it) => (
        <div key={it.name} className="border-t border-line py-4">
          <dt className="lp-display text-[1.75rem] text-ink">{it.name}</dt>
          <dd className="mt-1 max-w-lg text-[15px] leading-relaxed text-ink/75">{it.body}</dd>
        </div>
      ))}
    </dl>
  );
}

// Spread four: the contents page, one list on each leaf.
export function IndexSpread() {
  return (
    <section className="relative border-t border-line">
      <div className="mx-auto max-w-[120rem] px-5 pt-12 sm:px-10 lg:px-16 2xl:px-24 lg:pt-20">
        <h2 className="lp-display max-w-4xl text-[clamp(2.4rem,5vw,4rem)] text-ink">
          Everything else, <em>on two pages.</em>
        </h2>
      </div>
      <Spread className="border-t-0" left={<List items={MONEY} />} right={<List items={TOOLS} />} />
    </section>
  );
}
