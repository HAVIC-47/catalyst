import { pearson } from "@/lib/math";

// A made-up month, drawn on the landing so the pairing is visible before sign-up.
// Everything the page shows about it is computed from these two series.
export const MOODS = [4, 4, 4, 5, 4, 3, 3, 2, 2, 3, 4, 4, 5, 4, 3, 2, 1, 1, 2, 3, 4, 4, 5, 4, 3, 2, 1, 2, 3, 4];
export const SPENT = [
  260, 240, 300, 180, 540, 420, 480, 820, 500, 520, 300, 480, 150, 320, 600, 1100, 1600, 1500, 950, 480, 300, 640, 160,
  300, 520, 980, 1400, 900, 420, 280,
];
export const DAYS = MOODS.length;
export const R = pearson(MOODS, SPENT);

/** Days a low mood met a big spend: the ones the page marks in clay. */
export const MARKED = MOODS.map((m, i) => ({ day: i + 1, mood: m, spent: SPENT[i] })).filter(
  (d) => d.mood <= 2 && d.spent >= 1000,
);

/** Catmull-Rom through the points, written as one SVG cubic path. */
export function smooth(pts: [number, number][]): string {
  if (pts.length < 2) return "";
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: [number, number] = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: [number, number] = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}
