"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Privacy-first Firebase Analytics (GA4) Web Journey Tracker for Smart Bill Manager Web.
 *
 * Tracks strictly anonymized UX & conversion journeys directly into your own
 * Firebase Analytics / GA4 Property (551930425):
 *   - Page views + UTM attribution + page category (home / tool / blog / compare / go_bridge)
 *   - Every CTA click (Play Store download, Open-in-App intent, Calculator links, Nav clicks)
 *   - Calculator engagement & completion (calculator_id + interaction count; NEVER financial numbers)
 *   - Scroll depth milestones (25%, 50%, 75%, 90%) to see where readers drop off
 *   - Page exit summary (dwell_sec, max_scroll_pct, converted_to_play, last_interaction)
 *   - Unhandled browser JS errors (`web_client_error`) so broken pages surface immediately
 *
 * Set NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID (or replace the fallback below) with your
 * Firebase Console Web App Measurement ID (G-XXXXXXXXXX) from Property 551930425.
 */
export const FIREBASE_WEB_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-GSVC00ZB4J";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __sbmGtagReady?: boolean;
  }
}

function classifyPageType(pathname: string): string {
  if (!pathname || pathname === "/") return "home";
  if (pathname.startsWith("/go")) return "go_bridge";
  if (pathname.startsWith("/tools")) return "calculator";
  if (pathname.startsWith("/blog")) return "blog";
  if (pathname.startsWith("/compare") || pathname.startsWith("/vs")) return "compare";
  if (pathname.startsWith("/download")) return "download";
  if (pathname.startsWith("/pricing") || pathname.startsWith("/pro")) return "pricing";
  if (pathname.startsWith("/faq")) return "faq";
  if (pathname.startsWith("/features")) return "features";
  if (pathname.startsWith("/privacy") || pathname.startsWith("/terms")) return "legal";
  if (pathname.startsWith("/support")) return "support";
  if (
    pathname.startsWith("/bill-") ||
    pathname.startsWith("/subscription-") ||
    pathname.startsWith("/debt-") ||
    pathname.startsWith("/warranty-") ||
    pathname.startsWith("/budget-") ||
    pathname.startsWith("/offline-") ||
    pathname.startsWith("/safe-to-spend") ||
    pathname.startsWith("/daily-cash-")
  ) {
    return "feature_landing";
  }
  return "landing";
}

function readUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const sp = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
    const val = sp.get(key);
    if (val) out[key] = val.slice(0, 80);
  }
  if (Object.keys(out).length > 0) return out;
  // Preserve original landing UTMs across multi-page web journeys via sessionStorage
  try {
    const raw = window.sessionStorage.getItem("sbm_utm_attribution_v1");
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
        const val = typeof parsed?.[key] === "string" ? (parsed[key] as string) : "";
        if (val) out[key] = val.slice(0, 80);
      }
    }
  } catch {
    // Ignore storage access errors in restricted/private browsers
  }
  return out;
}

function nextSessionStep(): number {
  if (typeof window === "undefined") return 1;
  try {
    const cur = Number(window.sessionStorage.getItem("sbm_web_step_v1") || "0") || 0;
    const next = cur + 1;
    window.sessionStorage.setItem("sbm_web_step_v1", String(next));
    return next;
  } catch {
    return 1;
  }
}

function safeGtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag(...args);
  }
}

export function WebFirebaseAnalytics() {
  const pathname = usePathname() || "/";
  const initializedRef = useRef(false);

  // 1. Ensure gtag.js is bootstrapped (normally already initialized in <head> before hydration)
  useEffect(() => {
    const id = FIREBASE_WEB_MEASUREMENT_ID.trim();
    if (!id || !id.startsWith("G-") || initializedRef.current) return;
    initializedRef.current = true;

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      // CRITICAL: gtag.js strictly requires a native `arguments` object in dataLayer,
      // NEVER a rest-parameter Array (...args), or gtag.js silently drops all events.
      window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer?.push(arguments);
      };
    }

    if (!window.__sbmGtagReady) {
      window.__sbmGtagReady = true;
      window.gtag("js", new Date());
      window.gtag("config", id, {
        send_page_view: true,
        anonymize_ip: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
    }

    const scriptId = "sbm-firebase-gtag";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(script);
    }
  }, []);

  // 2. Track full per-page user journey, interactions, scroll depth, calculator usage, errors & exit
  useEffect(() => {
    const id = FIREBASE_WEB_MEASUREMENT_ID.trim();
    if (!id || !id.startsWith("G-")) return;

    const enteredAt = Date.now();
    const pageType = classifyPageType(pathname);
    const utm = readUtmParams();
    const sessionStep = nextSessionStep();
    let maxScrollPct = 0;
    let convertedToPlay = false;
    let lastInteraction = "page_enter";
    let calcInteractions = 0;
    let calcEngagedSent = false;
    let calcCompletedSent = false;
    const firedScrollMarks = new Set<number>();

    // Structured journey step (page_view is handled once by GA4 config + Enhanced Measurement
    // to prevent double-counting when Next.js App Router normalizes history state on hydration)
    safeGtag("event", "web_journey_step", {
      page_path: pathname,
      page_title: document.title,
      page_type: pageType,
      session_step: sessionStep,
      referrer_host: document.referrer ? (() => {
        try { return new URL(document.referrer).hostname; } catch { return "unknown"; }
      })() : "direct",
      ...utm,
    });

    if (pageType === "go_bridge") {
      safeGtag("event", "web_bio_bridge_view", {
        page_path: pathname,
        session_step: sessionStep,
        ...utm,
      });
    }

    // Global delegated click listener for CTAs, Play downloads, Open-in-App, nav & outbound links
    const onClick = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      const clickable = target?.closest("a, button") as HTMLElement | null;
      if (!clickable) return;

      const convType = clickable.getAttribute("data-conversion") || "";
      const placement = clickable.getAttribute("data-conversion-placement") || "";
      const href = clickable instanceof HTMLAnchorElement ? clickable.getAttribute("href") || "" : "";
      const label = (clickable.getAttribute("aria-label") || clickable.textContent || "").trim().slice(0, 64);

      if (convType === "play-download" || href.includes("play.google.com")) {
        convertedToPlay = true;
        lastInteraction = `play_download:${placement || "link"}`;
        safeGtag("event", "web_play_cta_click", {
          page_path: pathname,
          page_type: pageType,
          placement: placement || "inline",
          cta_label: label,
          transport_type: "beacon",
          ...utm,
        });
      } else if (convType === "open-in-app" || href.startsWith("intent://")) {
        convertedToPlay = true;
        lastInteraction = `open_in_app:${placement || "link"}`;
        safeGtag("event", "web_open_in_app_click", {
          page_path: pathname,
          page_type: pageType,
          placement: placement || "inline",
          cta_label: label,
          transport_type: "beacon",
          ...utm,
        });
      } else if (clickable.tagName === "A" || clickable.tagName === "BUTTON") {
        lastInteraction = `${clickable.tagName.toLowerCase()}:${label.slice(0, 40)}`;
        safeGtag("event", "web_ui_click", {
          page_path: pathname,
          page_type: pageType,
          session_step: sessionStep,
          element_type: clickable.tagName.toLowerCase(),
          element_label: label,
          target_path: href.startsWith("/") ? href.slice(0, 80) : href.startsWith("http") ? "external" : "action",
          ...utm,
        });
      }
    };

    // Track FAQ / expandable <details> disclosure interactions (zero PII)
    const onToggle = (ev: Event) => {
      const details = ev.target as HTMLDetailsElement | null;
      if (!details || details.tagName !== "DETAILS" || !details.open) return;
      const summaryText = (details.querySelector("summary")?.textContent || "").trim().slice(0, 80);
      lastInteraction = `faq_open:${summaryText.slice(0, 40)}`;
      safeGtag("event", "web_faq_expand", {
        page_path: pathname,
        page_type: pageType,
        question: summaryText,
        ...utm,
      });
    };

    // Calculator input engagement (strictly counts interactions — NEVER reads or transmits typed numbers!)
    const onInputOrChange = (ev: Event) => {
      if (pageType !== "calculator") return;
      const target = ev.target as HTMLElement | null;
      if (!target || !["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName)) return;

      calcInteractions += 1;
      lastInteraction = `calculator_input:${pathname}`;

      if (!calcEngagedSent) {
        calcEngagedSent = true;
        safeGtag("event", "web_calculator_engaged", {
          calculator_path: pathname,
          ...utm,
        });
      }
      if (!calcCompletedSent && calcInteractions >= 3) {
        calcCompletedSent = true;
        safeGtag("event", "web_calculator_completed", {
          calculator_path: pathname,
          interaction_count: calcInteractions,
          ...utm,
        });
      }
    };

    // Scroll depth milestones (25 / 50 / 75 / 90%)
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
      if (pct > maxScrollPct) maxScrollPct = pct;

      for (const mark of [25, 50, 75, 90]) {
        if (pct >= mark && !firedScrollMarks.has(mark)) {
          firedScrollMarks.add(mark);
          safeGtag("event", "web_scroll_milestone", {
            page_path: pathname,
            page_type: pageType,
            scroll_pct: mark,
          });
        }
      }
    };

    // Client-side JS error & unhandled promise rejection monitor (ignores noisy browser-extension & ResizeObserver events)
    const isBenignClientNoise = (msg: string, src: string) => {
      const m = msg.toLowerCase();
      const s = src.toLowerCase();
      if (m === "script error." || m === "script error") return true;
      if (m.includes("resizeobserver loop")) return true;
      if (s.startsWith("chrome-extension://") || s.startsWith("moz-extension://") || s.startsWith("safari-extension://")) return true;
      return false;
    };

    const onError = (ev: ErrorEvent) => {
      const msg = String(ev.message || "unknown_error").slice(0, 120);
      const rawSrc = String(ev.filename || "");
      if (isBenignClientNoise(msg, rawSrc)) return;
      safeGtag("event", "web_client_error", {
        page_path: pathname,
        page_type: pageType,
        error_message: msg,
        error_source: rawSrc.split("/").pop()?.slice(0, 60) || "inline",
      });
    };

    const onRejection = (ev: PromiseRejectionEvent) => {
      const msg = String(ev.reason || "unhandled_rejection").slice(0, 120);
      if (isBenignClientNoise(msg, "")) return;
      safeGtag("event", "web_client_error", {
        page_path: pathname,
        page_type: pageType,
        error_message: msg,
        error_source: "promise_rejection",
      });
    };

    // Page exit / drop-off summary
    let exitSent = false;
    const sendExit = () => {
      if (exitSent) return;
      exitSent = true;
      const dwellSec = Math.max(0, Math.round((Date.now() - enteredAt) / 1000));
      safeGtag("event", "web_page_exit", {
        page_path: pathname,
        page_type: pageType,
        session_step: sessionStep,
        dwell_sec: dwellSec,
        max_scroll_pct: maxScrollPct,
        converted_to_play: convertedToPlay ? "yes" : "no",
        last_interaction: lastInteraction.slice(0, 80),
        transport_type: "beacon",
        ...utm,
      });
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") sendExit();
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("toggle", onToggle, true);
    document.addEventListener("input", onInputOrChange, true);
    document.addEventListener("change", onInputOrChange, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", sendExit);

    return () => {
      sendExit();
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("input", onInputOrChange, true);
      document.removeEventListener("change", onInputOrChange, true);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", sendExit);
    };
  }, [pathname]);

  return null;
}
