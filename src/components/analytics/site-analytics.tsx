"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

import {
  GA_MEASUREMENT_ID,
  isAnalyticsEnabled,
  trackAnalyticsEvent,
} from "@/lib/analytics/gtag";

export function SiteAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!isAnalyticsEnabled()) return;
    trackAnalyticsEvent("landing_page_view", { page_path: pathname });
  }, [pathname]);

  useEffect(() => {
    if (!isAnalyticsEnabled()) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const el = target.closest<HTMLElement>("[data-analytics-event]");
      if (!el) return;
      const name = el.dataset.analyticsEvent;
      if (
        name === "cta_create_resume" ||
        name === "cta_register" ||
        name === "cta_guest" ||
        name === "template_family_select"
      ) {
        trackAnalyticsEvent(name, {
          page_path: pathname,
        });
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, true);
  }, [pathname]);

  if (!isAnalyticsEnabled()) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}