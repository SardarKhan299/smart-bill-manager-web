import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { PlayCta } from "../conversion-cta";

export const metadata = {
  title: "Smart Bill Manager Comparisons — Honest App vs. App Guides",
  description:
    "Factual, sourced comparisons of Smart Bill Manager against YNAB, Rocket Money, Mint replacements, and offline Android bill trackers. Checked Dec 2026.",
  alternates: { canonical: "/vs/" },
  openGraph: {
    title: "Smart Bill Manager vs. Top Budget & Bill Apps",
    description:
      "Honest pricing math, bank-login privacy trade-offs, and migration guides for YNAB, Rocket Money, Mint, and offline Android trackers.",
    url: "/vs/",
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Smart Bill Manager Comparisons" }],
  },
};

const COMPARISONS = [
  {
    href: "/vs/ynab/",
    title: "Smart Bill Manager vs. YNAB",
    verdict:
      "Pick YNAB for multi-device zero-based envelope sync across up to 6 people ($109/yr). Pick Smart Bill Manager for 100% offline Android bill reminders, Safe-to-Spend, receipt OCR, and a free tier or one-time Lifetime unlock.",
  },
  {
    href: "/vs/rocket-money/",
    title: "Smart Bill Manager vs. Rocket Money",
    verdict:
      "Pick Rocket Money for US concierge bill negotiation and automated Plaid bank pulls ($7–$15/mo). Pick Smart Bill Manager if you refuse bank logins, live outside the US, or want a private offline Android bill & warranty vault.",
  },
  {
    href: "/mint-alternative-offline/",
    title: "Best Offline Mint Alternatives (No Bank Login)",
    verdict:
      "Honest breakdown of 5 Mint replacements — including Smart Bill Manager, Actual Budget, Monarch Money, YNAB, and spreadsheets — ranked by privacy, pricing, and offline support.",
  },
  {
    href: "/best-offline-bill-tracker-android/",
    title: "Best Offline Bill Tracker for Android (2027)",
    verdict:
      "Built for Android users who refuse Plaid/Open Banking logins and want fast local due-date alerts, recurring rollover, and Safe-to-Spend math.",
  },
];

export default function VsIndexPage() {
  return (
    <main className="page">
      <Breadcrumbs items={[{ name: "Comparisons" }]} />
      <div className="container">
        <div className="section-head">
          <div className="kicker">HONEST COMPARISONS · CHECKED DEC 2026</div>
          <h1>Smart Bill Manager vs. Popular Budget &amp; Bill Apps</h1>
          <p className="lead">
            Every comparison below states clearly where the other app wins, cites live pricing, and helps you pick the right tool — even when that tool is not ours.
          </p>
        </div>

        <div className="grid-2">
          {COMPARISONS.map((item) => (
            <article className="card" key={item.href}>
              <h2>
                <Link href={item.href}>{item.title}</Link>
              </h2>
              <p>{item.verdict}</p>
              <p>
                <Link href={item.href}>Read full comparison →</Link>
              </p>
            </article>
          ))}
        </div>

        <div className="conversion-panel">
          <h2>Want to test offline Safe-to-Spend math before installing?</h2>
          <p>Try our free browser calculators (zero login) or download Smart Bill Manager free on Google Play.</p>
          <div className="actions">
            <PlayCta placement="vs-index-play" label="Download Free on Google Play" />
            <Link className="btn btn-secondary" href="/tools/safe-to-spend-calculator/">
              Try Safe-to-Spend Calculator
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
