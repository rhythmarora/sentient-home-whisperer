// Campaign attribution: read once from the landing URL, kept for the browser session.
export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

const STORAGE_KEY = "qubix_attribution";

/** Store the campaign tags found in the URL. A page load without tags keeps what was stored. */
export function captureAttribution(search: string = window.location.search): void {
  try {
    const params = new URLSearchParams(search);
    const found: Attribution = {};
    for (const key of ATTRIBUTION_KEYS) {
      const value = params.get(key)?.trim();
      if (value) found[key] = value.slice(0, 500);
    }
    if (Object.keys(found).length > 0) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
    }
  } catch {
    /* sessionStorage unavailable — leads are still saved, without attribution */
  }
}

export function getAttribution(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const result: Attribution = {};
    for (const key of ATTRIBUTION_KEYS) {
      if (typeof parsed[key] === "string" && parsed[key]) result[key] = parsed[key] as string;
    }
    return result;
  } catch {
    return {};
  }
}
