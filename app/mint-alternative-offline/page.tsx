import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { DesktopQrBridge, PlayCta } from "../conversion-cta";

export const metadata = {
  title: "5 Best Offline Mint Alternatives (No Bank Login, 2027)",
  description:
    "Left Mint and don't want Credit Karma ads or $109/yr bank sync? Compare 5 honest Mint alternatives — Smart Bill Manager, Actual Budget, Spreadsheets, Monarch, YNAB.",
  keywords: [
    "mint alternative offline",
    "mint alternative no bank login",
    "best offline budget app after mint",
    "private mint replacement android",
  ],
  alternates: { canonical: "/mint-alternative-offline/" },
  openGraph: {
    title: "5 Best Offline Mint Alternatives (No Bank Login)",
    description:
      "Honest breakdown of 5 Mint replacements with real trade-offs, pricing, and offline privacy ratings.",
    url: "/mint-alternative-offline/",
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Best Offline Mint Alternatives" }],
  },
};

const ALTERNATIVES = [
  {
    name: "1. Smart Bill Manager (Android)",
    verdict: "Best for Android users who want 100% offline bill reminders, Safe-to-Spend math, and on-device receipt OCR with zero bank login.",
    bestFor: "Households replacing Mint's bill alerts and monthly spending overview without cloud accounts or $100+/yr fees.",
    tradeOff: "Android-only right now; intentionally does not auto-pull live bank transactions.",
    pricing: "Free core tier (ads) · Pro ~$12.99/yr (7-day trial) or ~$24.99 Lifetime on Google Play.",
  },
  {
    name: "2. Actual Budget (Open Source / Self-Hosted)",
    verdict: "Best for technical desktop + mobile users who want open-source local-first envelope budgeting with optional self-hosted sync.",
    bestFor: "r/selfhosted users who want full desktop power and own their server.",
    tradeOff: "Requires self-hosting setup for multi-device sync; no built-in receipt OCR or warranty vault.",
    pricing: "Free open-source software (optional ~$1.50–$5/mo server hosting if self-hosted).",
  },
  {
    name: "3. Offline Excel / LibreOffice Calc Spreadsheet",
    verdict: "Best for desktop power users who want unlimited custom formulas and zero app dependencies.",
    bestFor: "People who already sit at a laptop weekly and love maintaining custom pivot tables.",
    tradeOff: "Zero phone push notifications before due dates and tedious mobile editing.",
    pricing: "$0 (LibreOffice Calc / Google Sheets) or Microsoft 365.",
  },
  {
    name: "4. YNAB (You Need A Budget)",
    verdict: "Best for households committed to cloud-synced zero-based envelope budgeting across up to 6 members.",
    bestFor: "Couples and families who want iOS + Android + web cloud sync and structured methodology.",
    tradeOff: "$109/yr ($14.99/mo), no free tier after 34-day trial, cloud account required.",
    pricing: "$109/yr or $14.99/mo (verified Dec 29, 2026 at ynab.com/pricing).",
  },
  {
    name: "5. Credit Karma (Intuit's Official Mint Migration)",
    verdict: "Best only if you specifically want free US credit score monitoring and automatic multi-bank net worth snapshots.",
    bestFor: "Users who do not mind credit card offers and cloud bank linking.",
    tradeOff: "Lacks classic Mint monthly category budgets, bill calendar, and offline privacy.",
    pricing: "Free (supported by financial product referrals).",
  },
];

export default function MintAlternativeOfflinePage() {
  return (
    <main className="page">
      <Breadcrumbs items={[{ name: "Comparisons", href: "/vs/" }, { name: "Offline Mint Alternatives" }]} />
      <div className="container prose">
        <div className="kicker">MINT REPLACEMENT GUIDE · UPDATED DEC 29, 2026</div>
        <h1>5 Best Offline Mint Alternatives (No Bank Login Required)</h1>
        <p className="lead">
          After Intuit shut down Mint and pushed users toward Credit Karma, three frustrations drove thousands of budgeters to look elsewhere: missing classic bill/budget views, heavy credit-offer upsells, and reluctance to hand bank logins to another cloud aggregator. Here are 5 honest replacements — with the exact trade-off of each.
        </p>

        {ALTERNATIVES.map((item) => (
          <section className="card" key={item.name} style={{ marginBottom: "1rem" }}>
            <h2>{item.name}</h2>
            <p><strong>Verdict:</strong> {item.verdict}</p>
            <p><strong>Best for:</strong> {item.bestFor}</p>
            <p><strong>Trade-off:</strong> {item.tradeOff}</p>
            <p><strong>Starting price:</strong> {item.pricing}</p>
          </section>
        ))}

        <h2>How to Move Off Mint Cleanly</h2>
        <ol>
          <li>Export any remaining Mint/Credit Karma transaction CSVs or list your 5–10 recurring monthly bills.</li>
          <li>Pick an offline tool (Smart Bill Manager on Android, or Actual Budget on desktop) so your ledger never breaks if a cloud service shuts down again.</li>
          <li>Use the <Link href="/tools/safe-to-spend-calculator/">free Safe-to-Spend calculator</Link> to verify your true post-bill cushion before payday.</li>
        </ol>

        <div className="conversion-panel">
          <h2>Want a Mint replacement that can never shut down your local data?</h2>
          <p>Smart Bill Manager runs 100% offline on Android with AES-256 local backups and zero bank logins.</p>
          <div className="actions">
            <PlayCta placement="mint-alt-bottom" label="Download Free on Google Play" />
            <Link className="btn btn-secondary" href="/vs/ynab/">
              Compare vs. YNAB
            </Link>
          </div>
        </div>

        <DesktopQrBridge />
      </div>
    </main>
  );
}
