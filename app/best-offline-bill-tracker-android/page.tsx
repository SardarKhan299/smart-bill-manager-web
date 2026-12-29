import Link from "next/link";
import { Breadcrumbs } from "../breadcrumbs";
import { DesktopQrBridge, PlayCta } from "../conversion-cta";

export const metadata = {
  title: "Best Offline Bill Tracker for Android (Zero Bank Login)",
  description:
    "For Android users who refuse Plaid/Open Banking logins: compare 5 offline-friendly bill & budget trackers for due-date alerts, widgets, and Safe-to-Spend.",
  keywords: [
    "best offline bill tracker android",
    "android bill reminder app no bank login",
    "offline budget app android 2027",
    "private bill organizer android",
  ],
  alternates: { canonical: "/best-offline-bill-tracker-android/" },
  openGraph: {
    title: "Best Offline Bill Tracker for Android (2027)",
    description:
      "Honest guide for privacy-first Android users who want reliable bill due-date alerts without linking bank passwords.",
    url: "/best-offline-bill-tracker-android/",
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Best Offline Bill Tracker for Android" }],
  },
};

const TOOLS = [
  {
    name: "1. Smart Bill Manager",
    verdict: "Top pick for Android households wanting dedicated bill due-date alarms, Safe-to-Spend math, a 4×2 home widget, and on-device OCR receipt/warranty scanning with zero bank logins.",
    detail: "Runs 100% locally in SQLite with optional AES-256 encrypted backups, 15 languages, and offline CSV import.",
    tradeOff: "Android-only (no iOS or desktop web sync).",
    pricing: "Free core tier · Pro ~$12.99/yr (7-day trial) or ~$24.99 Lifetime.",
  },
  {
    name: "2. Cashew (Offline Mode)",
    verdict: "Strong Material You Android expense tracker with optional local-only usage and clean visual charts.",
    detail: "Works offline without forcing bank connections, with optional Google Drive sync.",
    tradeOff: "Focused more on general expense categories than dedicated warranty vaults or Safe-to-Spend payday buffers.",
    pricing: "Free core tier · optional Pro subscription or one-time unlock.",
  },
  {
    name: "3. Actual Budget (Self-Hosted + Mobile Web)",
    verdict: "Best for Android users who also want a full desktop envelope ledger and don't mind self-hosting.",
    detail: "Open-source local-first database with strong desktop keyboard workflows.",
    tradeOff: "No native Android home-screen bill widget or on-device receipt OCR.",
    pricing: "Free open-source (optional self-hosting cost).",
  },
  {
    name: "4. Google Calendar + Offline Spreadsheet",
    verdict: "Best $0 DIY pairing if you only have 3–4 fixed monthly bills and prefer zero extra apps.",
    detail: "Recurring calendar alarms remind you of due dates while Excel/Calc tracks annual totals.",
    tradeOff: "No automatic Safe-to-Spend subtraction, no subscription cost audit, and no receipt scanning.",
    pricing: "$0.",
  },
  {
    name: "5. YNAB (Manual-Entry Mode)",
    verdict: "Best if you want zero-based envelope sync across Android + desktop + family members while entering transactions manually.",
    detail: "Supports unlinked manual accounts alongside its cloud sync engine.",
    tradeOff: "Still requires a cloud account and $109/yr subscription even if you never connect a bank.",
    pricing: "$109/yr or $14.99/mo (verified Dec 29, 2026).",
  },
];

export default function BestOfflineBillTrackerAndroidPage() {
  return (
    <main className="page">
      <Breadcrumbs items={[{ name: "Comparisons", href: "/vs/" }, { name: "Best Offline Bill Tracker for Android" }]} />
      <div className="container prose">
        <div className="kicker">ANDROID PRIVACY GUIDE · UPDATED DEC 29, 2026</div>
        <h1>Best Offline Bill Tracker for Android (Zero Bank Login, 2027)</h1>
        <p className="lead">
          For Android users who refuse to hand over bank passwords or pay $100+/year for broken Plaid syncs, <strong>Smart Bill Manager</strong> is the fastest dedicated offline bill tracker for due-date alerts, Safe-to-Spend math, and on-device receipt OCR—while Cashew and Actual Budget shine if you prioritize general expense charts or desktop self-hosting.
        </p>

        <h2>How We Picked (4 Criteria That Matter on Android)</h2>
        <ul>
          <li><strong>Zero forced bank logins:</strong> Works completely offline without Plaid, MX, or Open Banking credentials.</li>
          <li><strong>Reliable local reminders:</strong> Sends due-date notifications even in Airplane Mode so you avoid $35+ late fees.</li>
          <li><strong>Fast daily capture:</strong> Home-screen widget, quick logging, or on-device OCR so you do not quit from manual-entry fatigue.</li>
          <li><strong>Honest pricing:</strong> Free core usage or low-cost one-time unlock instead of $100+/yr rent.</li>
        </ul>

        {TOOLS.map((t) => (
          <section className="card" key={t.name} style={{ marginBottom: "1rem" }}>
            <h2>{t.name}</h2>
            <p><strong>Verdict:</strong> {t.verdict}</p>
            <p><strong>Android highlight:</strong> {t.detail}</p>
            <p><strong>Trade-off:</strong> {t.tradeOff}</p>
            <p><strong>Pricing:</strong> {t.pricing}</p>
          </section>
        ))}

        <div className="conversion-panel">
          <h2>Stop missing due dates — without linking a single bank account</h2>
          <p>Download Smart Bill Manager free on Google Play and set up your first bill in under 30 seconds.</p>
          <div className="actions">
            <PlayCta placement="best-offline-android-bottom" label="Download Free on Google Play" />
            <Link className="btn btn-secondary" href="/vs/">
              See All Comparisons
            </Link>
          </div>
        </div>

        <DesktopQrBridge />
      </div>
    </main>
  );
}
