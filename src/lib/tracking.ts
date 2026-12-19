// Conversion events for Google Analytics (gtag) and Meta Pixel (fbq).
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type ContactMethod = "whatsapp" | "phone";

export function trackLead(sourceForm: string): void {
  try {
    window.gtag?.("event", "generate_lead", { form: sourceForm });
    window.fbq?.("track", "Lead", { content_name: sourceForm });
  } catch {
    /* tracking must never break a form */
  }
}

export function trackContact(method: ContactMethod): void {
  try {
    window.gtag?.("event", "contact", { method });
    window.fbq?.("track", "Contact");
  } catch {
    /* ignore */
  }
}

/** Which contact method a link starts, if any. */
export function contactMethodForHref(href: string | null | undefined): ContactMethod | null {
  if (!href) return null;
  const h = href.trim().toLowerCase();
  if (h.startsWith("tel:")) return "phone";
  if (h.includes("wa.me/") || h.includes("api.whatsapp.com") || h.startsWith("whatsapp:")) return "whatsapp";
  return null;
}
