import { canTrack } from "@/lib/consent";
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
export async function captureAttribution(search: string = window.location.search): Promise<void> {
  if (!await canTrack("advertising")) {
    clearAttribution();
    return;
  }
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

export function clearAttribution(): void {
  try { window.sessionStorage.removeItem(STORAGE_KEY); } catch { /* storage unavailable */ }
}

/** Do not retain advertising click identifiers in ordinary page URLs after an opt-out. */
export function measurementPath(path: string, advertisingAllowed: boolean): string {
  if (advertisingAllowed) return path;
  const url = new URL(path, window.location.origin);
  url.searchParams.delete("gclid");
  url.searchParams.delete("fbclid");
  return url.pathname + url.search + url.hash;
}
