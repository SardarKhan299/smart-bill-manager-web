"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  buildAndroidIntentUrl,
  buildPlayStoreUrl,
  sanitizeUtmValue,
  type UtmAttribution,
} from "./conversion-cta";

const STORAGE_KEY = "sbm_utm_attribution_v1";

function readUtmFromLocation(): UtmAttribution | null {
  if (typeof window === "undefined") return null;
  const search = new URLSearchParams(window.location.search);
  const utm_source = sanitizeUtmValue(search.get("utm_source") || "");
  const utm_medium = sanitizeUtmValue(search.get("utm_medium") || "");
  const utm_campaign = sanitizeUtmValue(search.get("utm_campaign") || "");
  const utm_content = sanitizeUtmValue(search.get("utm_content") || "");
  const utm_term = sanitizeUtmValue(search.get("utm_term") || "");
  const deep_link_route = sanitizeUtmValue(search.get("deep_link_route") || "");

  if (!utm_source && !utm_medium && !utm_campaign && !utm_content) {
    return null;
  }

  return {
    ...(utm_source ? { utm_source } : {}),
    ...(utm_medium ? { utm_medium } : {}),
    ...(utm_campaign ? { utm_campaign } : {}),
    ...(utm_content ? { utm_content } : {}),
    ...(utm_term ? { utm_term } : {}),
    ...(deep_link_route ? { deep_link_route } : {}),
  };
}

function getStoredAttribution(): UtmAttribution | null {
  if (typeof window === "undefined") return null;
  try {
    const incoming = readUtmFromLocation();
    if (incoming) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(incoming));
      return incoming;
    }
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UtmAttribution;
    return parsed && (parsed.utm_source || parsed.utm_campaign) ? parsed : null;
  } catch {
    return readUtmFromLocation();
  }
}

function extractIntentRoute(href: string): string {
  const match = href.match(/^intent:\/\/([^#]+)#Intent;/);
  return match ? match[1] : "bills";
}

function extractExistingDeepLinkRoute(href: string): string | undefined {
  try {
    const url = new URL(href);
    const ref = url.searchParams.get("referrer");
    if (!ref) return undefined;
    const refParams = new URLSearchParams(ref);
    return refParams.get("deep_link_route") || undefined;
  } catch {
    return undefined;
  }
}

export function UtmPlayReferrerForwarder() {
  const pathname = usePathname();

  useEffect(() => {
    const utm = getStoredAttribution();
    if (!utm) return;

    const rewriteLinks = () => {
      const playLinks = document.querySelectorAll<HTMLAnchorElement>(
        'a[data-conversion="play-download"]'
      );
      playLinks.forEach((anchor) => {
        const placement =
          anchor.getAttribute("data-conversion-placement") || "website";
        const existingRoute = extractExistingDeepLinkRoute(anchor.href);
        anchor.href = buildPlayStoreUrl(placement, existingRoute, utm);
      });

      const intentLinks = document.querySelectorAll<HTMLAnchorElement>(
        'a[data-conversion="open-in-app"]'
      );
      intentLinks.forEach((anchor) => {
        const placement =
          anchor.getAttribute("data-conversion-placement") || "website";
        const route = extractIntentRoute(anchor.href);
        const fallbackPlayUrl = buildPlayStoreUrl(placement, route, utm);
        anchor.href = buildAndroidIntentUrl(route, fallbackPlayUrl);
      });
    };

    rewriteLinks();
  }, [pathname]);

  return null;
}
