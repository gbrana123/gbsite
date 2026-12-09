"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const measurementId = "G-W268P0N3E9";
const tagManagerId = "GTM-NMND4GH7";
const consentKey = "grownep-analytics-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function GoogleAnalytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(consentKey);
      if (saved === "granted" || saved === "denied") setConsent(saved);
    } catch {
      // Storage can be unavailable in private browsing.
    }
  }, []);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function (...args: unknown[]) { window.dataLayer?.push(args); };
    if (!document.getElementById("grownep-gtm")) {
      const tagManager = document.createElement("script");
      tagManager.id = "grownep-gtm";
      tagManager.async = true;
      tagManager.src = `https://www.googletagmanager.com/gtm.js?id=${tagManagerId}`;
      document.head.appendChild(tagManager);
    }
    if (!document.getElementById("grownep-ga4")) {
      window.gtag("js", new Date());
      const script = document.createElement("script");
      script.id = "grownep-ga4";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);
    }
    window.gtag("consent", "default", {
      analytics_storage: consent === "granted" ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500,
    });
    if (consent === "granted") {
      window.gtag("consent", "update", { analytics_storage: "granted" });
    }
    window.gtag("config", measurementId, { send_page_view: false });
    window.gtag("event", "page_view", {
      page_title: document.title,
      page_location: window.location.href,
    });
  }, [consent, pathname]);

  function choose(value: "granted" | "denied") {
    try { localStorage.setItem(consentKey, value); } catch { /* Continue without persistence. */ }
    setConsent(value);
  }

  if (consent !== null) return null;
  return (
    <aside aria-label="Analytics privacy choice" className="fixed bottom-4 left-4 right-4 z-[60] mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#0b1f2a] p-4 text-sm text-white shadow-2xl">
      <p>May we use Google Analytics to understand visits and improve GrowNep? It loads only if you accept.</p>
      <div className="mt-3 flex gap-3">
        <button type="button" onClick={() => choose("denied")} className="rounded-full border border-white/30 px-4 py-2">Decline</button>
        <button type="button" onClick={() => choose("granted")} className="rounded-full bg-[#f07c47] px-4 py-2 font-semibold text-[#0b1f2a]">Allow analytics</button>
      </div>
    </aside>
  );
}
