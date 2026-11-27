import { Bodoni_Moda, Noto_Serif_Bengali } from "next/font/google";

// Landing-only faces. Bodoni Moda is the Didone display (optical size on). It has no taka
// sign, so a light Noto Serif Bengali sits behind it in the display stack and the sign
// matches the hairline digits. Text stays in Hanken Grotesk, and Bengali captions in the
// Noto Serif/Sans Bengali the root layout already loads. Attached to the landing wrapper only.
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
});
const bengaliLight = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["300"],
  variable: "--font-bn-light",
  preload: false,
});

export const landingFontVars = `${bodoni.variable} ${bengaliLight.variable}`;
