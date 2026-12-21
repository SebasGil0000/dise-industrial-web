export type TrackingEventName =
  | 'contact_intent'
  | 'lead_smtp_accepted'
  | 'catalog_open'
  | 'lab_selection_quote';

export interface TrackingPayloadInput {
  event: TrackingEventName;
  contact_channel?: 'whatsapp' | 'email' | 'phone';
  contact_placement?: string;
  service_category?: string;
  landing_page?: string;
  catalog_category?: string;
  selected_count?: number;
}

export type SafeTrackingPayload = Record<string, string | number>;

const ALLOWED_KEYS = new Set<keyof TrackingPayloadInput>([
  'event',
  'contact_channel',
  'contact_placement',
  'service_category',
  'landing_page',
  'catalog_category',
  'selected_count',
]);

/**
 * Builds a strictly PII-free dataLayer payload for GTM / GA4 / Google Ads.
 * Never allows names, emails, locations, or free-text details into analytics.
 */
export function buildTrackingPayload(
  input: TrackingPayloadInput & { [extra: string]: unknown },
): SafeTrackingPayload {
  const payload: SafeTrackingPayload = { event: input.event };
  for (const [key, value] of Object.entries(input)) {
    if (!ALLOWED_KEYS.has(key as keyof TrackingPayloadInput)) continue;
    if (value === undefined || value === null || value === '') continue;
    if (typeof value === 'string' || typeof value === 'number') {
      payload[key] = value;
    }
  }
  return payload;
}

declare global {
  interface Window {
    dataLayer?: SafeTrackingPayload[];
  }
}

export function trackEvent(input: TrackingPayloadInput): SafeTrackingPayload {
  const payload = buildTrackingPayload({ ...input });
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
  }
  return payload;
}
