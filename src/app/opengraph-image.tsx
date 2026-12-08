import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The picture a shared link shows (WhatsApp, Facebook, X, search results): the name,
// the promise and the five mood colours on the light theme's sky blue. English only:
// the renderer has no Bangla font.
export const alt = "Catalyst — Your money has moods. A money and mood tracker.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MOODS = ["#E11D48", "#F97316", "#8B5CF6", "#38BDF8", "#22C55E"];

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/mark-light.png"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#E0F1FC",
          color: "#12141C",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo}`} width={72} height={72} alt="" />
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>Catalyst</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>Your money</div>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>has moods.</div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#3B3F4C" }}>Log every taka with the mood behind it.</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 16 }}>
            {MOODS.map((c) => (
              <div key={c} style={{ width: 56, height: 56, borderRadius: 999, background: c }} />
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#12141C", background: "#FF5C39", padding: "16px 32px", borderRadius: 999 }}>
            Money and mood tracker
          </div>
        </div>
      </div>
    ),
    size,
  );
}
