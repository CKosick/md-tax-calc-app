import { track } from '@vercel/analytics';

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

/** UI events tracked besides partner_click (ruled 2026-11-30). */
export type UiEventName = 'refine_open' | 'see_breakdown_click';

/**
 * Records a UI event in Vercel Analytics (and GA4 when gtag is loaded), the same way
 * trackPartnerClick records partner_click. Never throws, so analytics cannot break the page.
 */
export function trackUiEvent(name: UiEventName, stateSlug?: string): void {
  const properties = { state: stateSlug ?? 'unknown' };
  try {
    track(name, properties);
  } catch {
    // analytics must never break the page
  }
  try {
    const gtag = typeof window !== 'undefined' ? (window as GtagWindow).gtag : undefined;
    if (typeof gtag === 'function') {
      gtag('event', name, properties);
    }
  } catch {
    // ignore
  }
}
