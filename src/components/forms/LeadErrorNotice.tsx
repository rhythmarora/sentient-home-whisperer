import { SUPPORT_PHONE_DISPLAY, SUPPORT_PHONE_HREF, SUPPORT_WHATSAPP_HREF } from "@/lib/leads";
import { LeadValidationError } from "@/lib/contactChecks";

/** Pass the caught error: a contact-detail problem shows its own message, anything else the call/WhatsApp fallback. */
export function LeadErrorNotice({ className = "", error }: { className?: string; error?: unknown }) {
  if (error instanceof LeadValidationError) {
    return (
      <p role="alert" className={`font-body text-sm text-destructive ${className}`}>
        {error.message}
      </p>
    );
  }
  return (
    <p role="alert" className={`font-body text-sm text-destructive ${className}`}>
      We couldn't send your request. Please call{" "}
      <a href={SUPPORT_PHONE_HREF} className="underline text-foreground">
        {SUPPORT_PHONE_DISPLAY}
      </a>{" "}
      or{" "}
      <a href={SUPPORT_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="underline text-foreground">
        message us on WhatsApp
      </a>
      .
    </p>
  );
}
