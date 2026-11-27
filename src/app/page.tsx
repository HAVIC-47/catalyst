import "@/components/landing/landing.css";
import { landingFontVars } from "@/components/landing/landing-fonts";
import { SpreadNav } from "@/components/landing/spread-nav";
import { HeroSpread } from "@/components/landing/hero-spread";
import { PairingSpread } from "@/components/landing/pairing-spread";
import { EntrySpread } from "@/components/landing/entry-spread";
import { IndexSpread } from "@/components/landing/index-spread";
import { CloseSpread, SiteFooter } from "@/components/landing/close-spread";

// Public landing — the proxy allows this for anyone, authenticated or not.
// Its type and layout are scoped to the `.lp` wrapper, so the login pages and the
// signed-in app are untouched.
export default function LandingPage() {
  return (
    <div className={`lp ${landingFontVars}`}>
      <SpreadNav />
      <main>
        <HeroSpread />
        <PairingSpread />
        <EntrySpread />
        <IndexSpread />
        <CloseSpread />
      </main>
      <SiteFooter />
    </div>
  );
}
