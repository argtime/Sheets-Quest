// Thin wrapper around the Google Tag Manager data layer.
//
// GTM only reacts to events it has a trigger for: the container (GTM-K5Q8ZVZ6)
// needs a "Custom Event" trigger named exactly as the strings below, wired to a
// GA4 Event tag. Names here and in the container must match.

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

export type AnalyticsEvent = 'sheet_download';

/**
 * Push a named event to the data layer. Never throws — analytics must not be
 * able to break the app — and never accepts content from the user's activity
 * (see the Privacy dialog: only the fact that an event happened is recorded).
 */
export function trackEvent(event: AnalyticsEvent): void {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event });
  } catch {
    // Blocked or unavailable analytics is expected; ignore.
  }
}
