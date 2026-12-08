import Link from "next/link";
import { DesktopQrBridge, OpenInAppCta, PlayCta } from "../conversion-cta";

export const metadata = {
  title: "Smart Bill Manager — Free Android App & Offline Money Tools",
  description:
    "Download Smart Bill Manager free on Google Play (100% offline, zero bank login) or try 9 free browser calculators for Safe-to-Spend, bills, debt, and subscriptions.",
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
    <main className="page">
      <div className="container prose">
        <div className="kicker">100% OFFLINE · ZERO BANK LOGIN</div>
        <h1>Smart Bill Manager</h1>
        <p className="lead">
          Never miss a bill, stop forgotten subscriptions, and know your real daily Safe-to-Spend — completely private on your phone.
        </p>

        <div className="conversion-panel">
          <h2>1. Get the Free Android App</h2>
          <ul>
            <li>Monthly bill reminders &amp; recurring subscription tracker</li>
            <li>On-device AI receipt OCR &amp; warranty expiry vault</li>
            <li>Daily Safe-to-Spend budget &amp; 7-day No-Spend streak</li>
          </ul>
          <div className="actions">
            <PlayCta placement="bio-link-primary" label="Download Free on Google Play" />
            <OpenInAppCta route="bills" placement="bio-link-open-app" label="Open App" secondary />
          </div>
        </div>

        <div className="conversion-panel">
          <h2>2. Try 9 Free Browser Calculators (No Login)</h2>
          <p>
            Calculate your Safe-to-Spend, compare Debt Snowball vs. Avalanche, or audit recurring subscriptions right in your browser.
          </p>
          <div className="actions">
            <Link className="btn btn-primary" href="/tools/">
              Open Free Calculators
            </Link>
            <Link className="btn btn-secondary" href="/tools/safe-to-spend-calculator/">
              Safe-to-Spend Tool
            </Link>
          </div>
        </div>

        <DesktopQrBridge />
      </div>
    </main>
  );
}
