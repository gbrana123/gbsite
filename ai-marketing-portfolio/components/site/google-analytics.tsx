"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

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

  return (
    <>
      {consent === "granted" && <>
        <Script id="google-analytics-src" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="lazyOnload" />
        <Script id="google-tag-manager" src={`https://www.googletagmanager.com/gtm.js?id=${tagManagerId}`} strategy="lazyOnload" />
        <Script id="meta-pixel" strategy="lazyOnload">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1165406799292454');fbq('track','PageView');`}</Script>
      </>}
      {consent === null && <aside aria-label="Analytics privacy choice" className="fixed bottom-4 left-4 right-4 z-[60] mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#0b1f2a] p-4 text-sm text-white shadow-2xl">
        <p>May we use Google Analytics to understand visits and improve GrowNep? It loads only if you accept.</p>
        <div className="mt-3 flex gap-3">
          <button type="button" onClick={() => choose("denied")} className="rounded-full border border-white/30 px-4 py-2">Decline</button>
          <button type="button" onClick={() => choose("granted")} className="rounded-full bg-[#f07c47] px-4 py-2 font-semibold text-[#0b1f2a]">Allow analytics</button>
        </div>
      </aside>}
    </>
  );
}
