import Link from "next/link";
import { DesktopQrBridge, OpenInAppCta, PlayCta } from "../conversion-cta";
import { QuickSafeToSpendPreview } from "./quick-safe-to-spend";

export const metadata = {
  title: "Smart Bill Manager — Free Offline Bill Tracker & Safe-to-Spend App",
  description:
    "Know your real Safe-to-Spend after bills without linking a bank account. Download Smart Bill Manager free on Google Play (5.0★ rated) or try our 10-second calculator.",
  alternates: { canonical: "/go/" },
  openGraph: {
    title: "Smart Bill Manager — Free Offline Bill & Budget App",
    description:
      "Track bills, scan receipts offline, and see your real daily Safe-to-Spend — zero bank login required.",
    url: "/go/",
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Smart Bill Manager" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Bill Manager — Free Offline Bill & Budget App",
    description:
      "Track bills, scan receipts offline, and see your real daily Safe-to-Spend — zero bank login required.",
    images: ["/og-image.svg"],
  },
};

export default function BioLinkPage() {
  return (
    <main className="page" style={{ paddingTop: 32 }}>
      <div className="container prose" style={{ maxWidth: 860 }}>
        <div className="eyebrow">5.0★ ON GOOGLE PLAY · 100% OFFLINE · ZERO BANK LOGIN</div>
        <h1 style={{ fontSize: "clamp(30px, 4vw, 44px)", marginBottom: 12 }}>
          Stop Guessing What&apos;s Safe to Spend After Bills
        </h1>
        <p className="lead" style={{ marginBottom: 20 }}>
          Smart Bill Manager tracks bills, subscriptions, warranties, and your real daily Safe-to-Spend completely offline on Android — no Plaid, no cloud syncs, and no $109/yr subscription required.
        </p>

        {/* Primary Above-the-Fold Android CTA + Desktop QR Bridge */}
        <div
          className="card"
          style={{
            marginBottom: 24,
            borderColor: "var(--color-primary)",
            background: "linear-gradient(145deg, var(--bg-surface), var(--color-primary-soft))",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 340px" }}>
              <h2 style={{ fontSize: 22, marginBottom: 8 }}>Get Smart Bill Manager Free on Android</h2>
              <ul style={{ margin: "0 0 16px", paddingLeft: 20, fontSize: 15 }}>
                <li><strong>5-second bill setup</strong> — add your first bill without creating an account</li>
                <li><strong>On-device AI receipt OCR</strong> &amp; warranty expiry alerts</li>
                <li><strong>Free forever core app</strong> — optional 7-day Pro trial ($12.99/yr or $24.99 once)</li>
              </ul>
              <div className="actions" style={{ marginTop: 12 }}>
                <PlayCta placement="bio-link-hero" label="Download Free on Google Play" />
                <OpenInAppCta route="bills" placement="bio-link-open-app" label="Already Installed? Open App" secondary />
              </div>
            </div>
            <div style={{ textAlign: "center", flex: "0 0 auto" }}>
              <img
                src="/play-qr.svg"
                width={132}
                height={132}
                alt="Scan with Android phone to install Smart Bill Manager on Google Play"
                style={{ borderRadius: 12, background: "#fff", padding: 8, border: "1px solid var(--border-subtle)" }}
              />
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginTop: 6 }}>
                On desktop? Scan for Android
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 10-Second Safe-to-Spend Value Preview */}
        <QuickSafeToSpendPreview />

        <div className="conversion-panel" style={{ marginBottom: 24 }}>
          <h2>More Free Offline Browser Tools (No Login)</h2>
          <p>
            Compare Debt Snowball vs. Avalanche, audit subscriptions, or compare offline Android bill trackers vs. YNAB &amp; Rocket Money.
          </p>
          <div className="actions">
            <Link className="btn btn-secondary" href="/tools/">
              All 9 Free Calculators
            </Link>
            <Link className="btn btn-secondary" href="/vs/ynab/">
              vs. YNAB ($109/yr)
            </Link>
            <Link className="btn btn-secondary" href="/vs/rocket-money/">
              vs. Rocket Money
            </Link>
          </div>
        </div>

        <DesktopQrBridge heading="Keep it on your phone" />
      </div>
    </main>
  );
}
