export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

export type AnalyticsEventName =
  | "cta_create_resume"
  | "cta_register"
  | "cta_guest"
  | "template_family_select"
  | "landing_page_view";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetId: string | Date,
      params?: Record<string, string | number | boolean>,
    ) => void;
    dataLayer?: unknown[];
  }
}

export function isAnalyticsEnabled(): boolean {
  return GA_MEASUREMENT_ID.length > 0;
}

/** Fire a GA4 event without resume content or PII in parameters. */
export function trackAnalyticsEvent(
  name: AnalyticsEventName,
  params?: Record<string, string>,
): void {
  if (typeof window === "undefined" || !isAnalyticsEnabled()) return;
  window.gtag?.("event", name, {
    send_to: GA_MEASUREMENT_ID,
    ...params,
  });
}