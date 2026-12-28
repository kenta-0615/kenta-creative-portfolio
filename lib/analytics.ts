export const analyticsEventNames = [
  "view_work", "view_service", "cta_click", "contact_start", "contact_error",
  "contact_submit", "demo_open", "booking_complete", "add_to_cart",
] as const;
export type AnalyticsEventName = (typeof analyticsEventNames)[number];

export function isAnalyticsEventName(value: unknown): value is AnalyticsEventName {
  return analyticsEventNames.some((name) => name === value);
}

/** 操作名とパスだけを送る。計測の失敗で画面の操作を妨げない。 */
export function trackEvent(event: AnalyticsEventName): void {
  try {
    navigator.sendBeacon?.("/api/events", new Blob([JSON.stringify({ event, path: location.pathname })], { type: "application/json" }));
  } catch {
    // 計測できなくても利用者の操作は続行する。
  }
}
