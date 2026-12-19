import { useEffect } from "react";
import { contactMethodForHref, trackContact } from "@/lib/tracking";

/** Reports every click on a phone or WhatsApp link, anywhere on the site. */
export function ContactClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]");
      const method = contactMethodForHref(link?.getAttribute("href"));
      if (method) trackContact(method);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
