import Link from "next/link";

export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.smartbillmanager";

export function sanitizePlacement(placement: string): string {
  return (
    String(placement || "website")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "website"
  );
}

export interface UtmAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  deep_link_route?: string;
}

export function sanitizeUtmValue(value?: string): string {
  if (!value) return "";
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 80);
}

export function buildPlayStoreUrl(
  placement: string = "website",
  deepLinkRoute?: string,
  utm?: UtmAttribution
): string {
  const cleanPlacement = sanitizePlacement(placement);
  const source = sanitizeUtmValue(utm?.utm_source) || "website";
  const medium = sanitizeUtmValue(utm?.utm_medium) || "seo";
  const campaign = sanitizeUtmValue(utm?.utm_campaign) || cleanPlacement;
  const content = sanitizeUtmValue(utm?.utm_content);
  const term = sanitizeUtmValue(utm?.utm_term);
  const cleanRoute = deepLinkRoute
    ? sanitizePlacement(deepLinkRoute.replace(/^\/+|\/+$/g, ""))
    : sanitizePlacement((utm?.deep_link_route || "").replace(/^\/+|\/+$/g, ""));

  const params = new URLSearchParams();
  params.set("utm_source", source);
  params.set("utm_medium", medium);
  params.set("utm_campaign", campaign);
  if (content) params.set("utm_content", content);
  if (term) params.set("utm_term", term);
  if (utm?.utm_source) params.set("web_placement", cleanPlacement);
  if (cleanRoute && cleanRoute !== "website") params.set("deep_link_route", cleanRoute);

  return `${PLAY_URL}&referrer=${encodeURIComponent(params.toString())}`;
}

export function buildAndroidIntentUrl(route: string, playUrl: string = PLAY_URL): string {
  const cleanRoute = route.replace(/^\/+|\/+$/g, "") || "bills";
  return `intent://${cleanRoute}#Intent;scheme=smartbillmanager;package=com.smartbillmanager;S.browser_fallback_url=${encodeURIComponent(playUrl)};end`;
}

export function PlayCta({
  placement,
  label = "Download on Google Play",
  secondary = false,
}: {
  placement: string;
  label?: string;
  secondary?: boolean;
}) {
  return (
    <a
      className={secondary ? "btn btn-secondary" : "btn btn-primary"}
      href={buildPlayStoreUrl(placement)}
      target="_blank"
      rel="noopener noreferrer"
      data-conversion="play-download"
      data-conversion-placement={sanitizePlacement(placement)}
    >
      {label}
    </a>
  );
}

export function OpenInAppCta({
  route,
  placement,
  label = "Open in Smart Bill Manager",
  secondary = false,
}: {
  route: string;
  placement: string;
  label?: string;
  secondary?: boolean;
}) {
  const cleanPlacement = sanitizePlacement(placement);
  const cleanRoute = route.replace(/^\/+|\/+$/g, "") || "bills";
  const fallbackPlayUrl = buildPlayStoreUrl(cleanPlacement, cleanRoute);
  return (
    <a
      className={secondary ? "btn btn-secondary" : "btn btn-primary"}
      href={buildAndroidIntentUrl(cleanRoute, fallbackPlayUrl)}
      data-conversion="open-in-app"
      data-conversion-placement={cleanPlacement}
    >
      {label}
    </a>
  );
}

export function AppCta({
  placement,
  label = "Get Smart Bill Manager",
}: {
  placement: string;
  label?: string;
}) {
  return (
    <Link
      className="btn btn-primary"
      href="/download/"
      data-conversion="download-page"
      data-conversion-placement={sanitizePlacement(placement)}
    >
      {label}
    </Link>
  );
}

export function DesktopQrBridge({
  heading = "On a computer? Scan to install on Android",
  body = "Point your Android phone camera at this QR code to open Smart Bill Manager directly in the Google Play Store — no typing or desktop sign-in needed.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <aside className="desktop-qr-bridge" aria-label="QR code to install Smart Bill Manager on Android">
      <img
        src="/play-qr.svg"
        width={136}
        height={136}
        loading="lazy"
        decoding="async"
        alt="QR code linking to Smart Bill Manager on Google Play"
      />
      <div>
        <h3>{heading}</h3>
        <p>{body}</p>
      </div>
    </aside>
  );
}
