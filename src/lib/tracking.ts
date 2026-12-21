import { measurementPath } from "@/lib/attribution";
import { canTrack } from "@/lib/consent";
import { permitsOrdinaryAds, updateGoogleAdConsent } from "@/lib/ad-consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const GOOGLE_ADS_ID = "AW-18644713826";
export const GOOGLE_ADS_ENQUIRY = "AW-18644713826/Fy3-COHMudAdEOKCv7pF";
const GA_ID = "G-5NGBRRTGZH";
let analyticsConfigured = false;
let adsConfigured = false;
let metaConfigured = false;

function loadGoogleTag(id = GA_ID) {
  if (document.querySelector("script[data-qubix-google]")) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("set", "developer_id.dZjgwMW", true);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  script.dataset.qubixGoogle = "true";
  document.head.appendChild(script);
}

export async function initialiseTracking(): Promise<void> {
  const [analytics, advertising] = await Promise.all([canTrack("analytics"), permitsOrdinaryAds()]);
  // Re-read after asynchronous permission lookup, including a withdrawal during lookup.
  if (analytics && await canTrack("analytics")) {
    loadGoogleTag();
    if (!analyticsConfigured) {
      window.gtag?.("config", GA_ID, { send_page_view: false });
      analyticsConfigured = true;
    }
  }
  if (advertising && await permitsOrdinaryAds()) {
    loadGoogleTag(GOOGLE_ADS_ID);
    updateGoogleAdConsent("granted");
    if (!adsConfigured) {
      window.gtag?.("config", GOOGLE_ADS_ID);
      adsConfigured = true;
    }
    if (!metaConfigured) {
      const pixel = function (...args: unknown[]) {
        const f = pixel as typeof pixel & { callMethod?: (...args: unknown[]) => void; queue: unknown[][] };
        if (f.callMethod) f.callMethod(...args); else f.queue.push(args);
      };
      Object.assign(pixel, { queue: [], push: pixel, loaded: true, version: "2.0" });
      window.fbq = window.fbq || pixel;
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      script.dataset.qubixMeta = "true";
      document.head.appendChild(script);
      window.fbq("init", "1351385747195318");
      metaConfigured = true;
    }
    window.fbq?.("consent", "grant");
  } else {
    window.fbq?.("consent", "revoke");
  }
}

export async function trackPage(path: string): Promise<void> {
  const analyticsAllowed = await canTrack("analytics");
  const adsAllowed = await permitsOrdinaryAds();
  await initialiseTracking();
  if (analyticsAllowed && await canTrack("analytics")) window.gtag?.("event", "page_view", {
    send_to: GA_ID, page_path: measurementPath(path, adsAllowed), page_location: window.location.origin + measurementPath(path, adsAllowed), page_title: document.title,
  });
  if (adsAllowed && await permitsOrdinaryAds()) window.fbq?.("track", "PageView");
}

export type ContactMethod = "whatsapp" | "phone";

/**
 * countAsAdResult false keeps the enquiry out of Google Ads results (below the minimum project budget),
 * so bidding does not learn from it. Analytics still records it.
 */
export async function trackLead(sourceForm: string, countAsAdResult = true): Promise<void> {
  // Snapshot permission at outcome time: blocked outcomes are never replayed after acceptance.
  const analytics = await canTrack("analytics");
  const advertising = await permitsOrdinaryAds();
  try {
    await initialiseTracking();
    if (analytics && await canTrack("analytics")) window.gtag?.("event", "generate_lead", { form: sourceForm, send_to: GA_ID });
    if (countAsAdResult && advertising && await permitsOrdinaryAds()) {
      window.gtag?.("event", "conversion", { send_to: GOOGLE_ADS_ENQUIRY });
      window.fbq?.("track", "Lead", { content_name: sourceForm });
    }
  } catch { /* Measurement never prevents saving an enquiry. */ }
}

export async function trackContact(method: ContactMethod): Promise<void> {
  const analytics = await canTrack("analytics");
  const advertising = await permitsOrdinaryAds();
  try {
    await initialiseTracking();
    if (analytics && await canTrack("analytics")) window.gtag?.("event", "contact", { method, send_to: GA_ID });
    if (advertising && await permitsOrdinaryAds()) window.fbq?.("track", "Contact");
  } catch { /* A contact link must still work. */ }
}

export function contactMethodForHref(href: string | null | undefined): ContactMethod | null {
  if (!href) return null;
  const h = href.trim().toLowerCase();
  if (h.startsWith("tel:")) return "phone";
  if (h.includes("wa.me/") || h.includes("api.whatsapp.com") || h.startsWith("whatsapp:")) return "whatsapp";
  return null;
}
