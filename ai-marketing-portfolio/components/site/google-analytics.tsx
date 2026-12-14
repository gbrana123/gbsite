"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const measurementId = "G-W268P0N3E9";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function GoogleAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function (...args: unknown[]) { window.dataLayer?.push(args); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, { send_page_view: true });

    if (!document.querySelector(`script[data-grownep-ga="${measurementId}"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.dataset.grownepGa = measurementId;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_title: document.title,
        page_location: window.location.href,
      });
    }
  }, [pathname]);

  return <span aria-hidden="true" className="hidden" data-grownep-analytics="true" />;
}
