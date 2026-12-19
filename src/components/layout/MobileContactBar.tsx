import { MessageCircle, Phone } from "lucide-react";
import { SUPPORT_PHONE_HREF, SUPPORT_WHATSAPP_HREF } from "@/lib/leads";

export function MobileContactBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-background text-foreground md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a href={SUPPORT_PHONE_HREF} className="flex min-h-14 items-center justify-center gap-2 border-r border-border font-body text-sm font-medium">
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call Qubix
      </a>
      <a href={SUPPORT_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center gap-2 font-body text-sm font-medium">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp Qubix
      </a>
    </nav>
  );
}