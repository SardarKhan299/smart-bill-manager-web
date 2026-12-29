import type {Metadata} from "next";
import "./globals.css";
import Link from "next/link";
import {SiteJsonLd} from "./site-jsonld";
import {buildPlayStoreUrl} from "./conversion-cta";
import {UtmPlayReferrerForwarder} from "./utm-attribution";
import {WebFirebaseAnalytics} from "./web-firebase-analytics";

const SITE_URL = "https://smart-bill-manager-web.sardar-khan299.workers.dev";
const GOOGLE_SITE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata:Metadata={
  metadataBase:new URL(SITE_URL),
  alternates:{canonical:"/"},
  title:{
    default:"Smart Bill Manager – Bill Tracker, Budget & Expense App",
    template:"%s | Smart Bill Manager"
  },
  description:"Smart Bill Manager is a private household finance app for tracking bills, subscriptions, expenses, budgets and upcoming commitments. See what you can safely spend.",
  openGraph:{
    title:"Smart Bill Manager – Bill Tracker, Budget & Expense App",
    description:"Track bills, subscriptions, expenses and budgets. Know what you owe and what you can safely spend.",
    url:SITE_URL,
    siteName:"Smart Bill Manager",
    type:"website",
    locale:"en_GB",
    images:[{url:"/og-image.svg",width:1200,height:630,alt:"Smart Bill Manager — private household money assistant"}]
  },
  twitter:{
    card:"summary_large_image",
    title:"Smart Bill Manager – Bill Tracker, Budget & Expense App",
    description:"Track bills, subscriptions, expenses and budgets. Know what you owe and what you can safely spend.",
    images:["/og-image.svg"]
  },
  applicationName:"Smart Bill Manager",
  icons:{icon:"/icon.svg",shortcut:"/icon.svg",apple:"/icon.svg"},
  manifest:"/manifest.webmanifest",
  category:"finance",
  ...(GOOGLE_SITE_VERIFICATION ? {verification:{google:GOOGLE_SITE_VERIFICATION}} : {}),
  other: {
    "p:domain_verify": "2efc95ed020a6c1bdf99f2593fab1935",
  },
  robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},
};

export default function RootLayout({children}:{children:React.ReactNode}){
  const gaMeasurementId = (process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-GSVC00ZB4J").trim();
  const gaBootstrapScript = gaMeasurementId.startsWith("G-")
    ? `window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}window.gtag=gtag;window.__sbmGtagReady=true;gtag('js',new Date());gtag('config',${JSON.stringify(gaMeasurementId)},{send_page_view:true,anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});`
    : "";
  return <html lang="en-GB">
    <head>
      {gaMeasurementId.startsWith("G-") && (
        <>
          <script
            id="sbm-firebase-gtag"
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
          />
          <script dangerouslySetInnerHTML={{__html: gaBootstrapScript}} />
        </>
      )}
    </head>
    <body>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <SiteJsonLd/>
    <UtmPlayReferrerForwarder/>
    <WebFirebaseAnalytics/>
    <header><div className="container nav">
      <Link className="logo" href="/"><span className="logo-mark">SB</span>Smart Bill Manager</Link>
      <nav className="nav-links" aria-label="Primary navigation">
        <Link href="/features/">Features</Link><Link href="/bill-tracker/">Bill Tracker</Link><Link href="/blog/">Blog</Link><Link href="/tools/">Tools</Link><Link href="/faq/">FAQ</Link><Link href="/pricing/">Pricing</Link><Link href="/support/">Support</Link>
      </nav>
      <a className="btn btn-primary" href={buildPlayStoreUrl("header-nav")} target="_blank" rel="noopener noreferrer" data-conversion="play-download" data-conversion-placement="header-nav" aria-label="Download Smart Bill Manager on Google Play">Download</a>
    </div></header>
    <div id="main-content">{children}</div>
    <footer><div className="container footer-grid"><span>© 2026 Smart Bill Manager</span><span><Link href="/offline-budget-app/">Offline Budget</Link> · <Link href="/offline-receipt-scanner/">Receipt Scanner</Link> · <Link href="/warranty-tracker/">Warranty Vault</Link> · <Link href="/bill-reminder-app/">Bill Reminder</Link> · <Link href="/daily-cash-tracker/">Cash Log</Link> · <Link href="/debt-tracker/">Debt Tracker</Link> · <Link href="/vs/">Compare Apps</Link> · <Link href="/vs/ynab/">vs YNAB</Link> · <Link href="/vs/rocket-money/">vs Rocket Money</Link> · <Link href="/mint-alternative-offline/">Mint Alternatives</Link> · <Link href="/best-offline-bill-tracker-android/">Best Offline Android</Link> · <Link href="/blog/">Blog</Link> · <Link href="/tools/">Tools</Link> · <Link href="/faq/">FAQ</Link> · <Link href="/privacy/">Privacy</Link> · <Link href="/support/">Support</Link></span></div></footer>
  </body></html>;
}
