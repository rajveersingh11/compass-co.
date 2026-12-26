export type AnalyticsEventName =
  | 'whatsapp_quote_click'
  | 'view_itinerary'
  | 'lead_submitted'
  | 'hold_ref_generated';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number>
): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
