import { supabase } from "@/integrations/supabase/client";
import { getAttribution, measurementPath } from "@/lib/attribution";
import { canTrack, readChoice } from "@/lib/consent";
import { trackLead } from "@/lib/tracking";
import { pushLeadToZoho } from "@/hooks/useZohoSalesIQ";
import { contactProblem, LeadValidationError } from "@/lib/contactChecks";

export const SUPPORT_PHONE_DISPLAY = "+91 80502 00008";
export const SUPPORT_PHONE_HREF = "tel:+918050200008";
export const SUPPORT_WHATSAPP_HREF = "https://wa.me/918050200008";

export interface LeadInput {
  /** Which form produced the lead, e.g. "Contact Form". */
  sourceForm: string;
  name?: string;
  email?: string;
  phone?: string;
  propertyType?: string;
  message?: string;
  interest?: string;
  budgetRange?: string;
  /** Extra answers that have no column of their own. */
  details?: Record<string, string>;
}

const clean = (value: string | undefined, max: number): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed.slice(0, max) : null;
};

/**
 * Saves the lead, then notifies the sales team and Zoho SalesIQ.
 * Throws when the lead could not be saved — callers show the success state only after it resolves.
 * Throws LeadValidationError, before anything is saved or counted, when the contact details are junk.
 */
/** Budget answer below the smallest project Qubix takes on; such enquiries are not counted as ad results. */
export const BELOW_MINIMUM_BUDGET = "Below ₹15 lakh";

export async function submitLead(input: LeadInput): Promise<void> {
  const problem = contactProblem(input);
  if (problem) throw new LeadValidationError(problem);

  const adsAllowed = await canTrack("advertising");
  const attribution = adsAllowed ? getAttribution() : {};
  const details: Record<string, string> = {};
  for (const [key, value] of Object.entries(input.details ?? {})) {
    if (value) details[key] = String(value).slice(0, 500);
  }

  const row = {
    name: clean(input.name, 100),
    email: clean(input.email, 255),
    phone: clean(input.phone, 30),
    property_type: clean(input.propertyType, 100),
    project_type: clean(input.propertyType, 100),
    budget_range: clean(input.budgetRange, 100),
    message: clean(input.message, 2000),
    interest: clean(input.interest, 200),
    source_form: input.sourceForm,
    source: input.sourceForm,
    page_path: measurementPath(window.location.pathname + window.location.search, adsAllowed).slice(0, 500),
    metadata: { ...details, measurement_consent: { notice: "qubix-cookies-v1", recorded_at: new Date().toISOString(), advertising: readChoice("advertising") ?? (adsAllowed ? "regional-permission" : "not-granted"), analytics: readChoice("analytics") ?? "regional-default" } },
    utm_source: attribution.utm_source ?? null,
    utm_medium: attribution.utm_medium ?? null,
    utm_campaign: attribution.utm_campaign ?? null,
    utm_term: attribution.utm_term ?? null,
    utm_content: attribution.utm_content ?? null,
    gclid: attribution.gclid ?? null,
    fbclid: attribution.fbclid ?? null,
  };

  // 1. Save first. Visitors cannot read the table, so no row is selected back.
  const { error } = await supabase.from("leads").insert(row);
  if (error) throw new Error(error.message || "Lead could not be saved");

  // 2. Conversion events — only for leads someone can follow up on.
  //    A budget below the minimum project size is saved and sent to the team, but not reported as an ad result.
  if (row.phone || row.email) void trackLead(input.sourceForm, row.budget_range !== BELOW_MINIMUM_BUDGET);

  // 3. Notify the sales team (non-blocking: the lead is already saved).
  supabase.functions
    .invoke("notify-lead", {
      body: {
        name: row.name,
        email: row.email,
        phone: row.phone,
        property_type: row.property_type,
        budget_range: row.budget_range,
        message: row.message,
        interest: row.interest,
        source_form: row.source_form,
        page_path: row.page_path,
        ...attribution,
        metadata: details,
      },
    })
    .then(({ error: notifyError }) => {
      if (notifyError) console.error("notify-lead failed:", notifyError);
    })
    .catch((err) => console.error("notify-lead failed:", err));

  // 4. Zoho SalesIQ visitor profile (non-blocking).
  pushLeadToZoho({
    name: row.name ?? undefined,
    email: row.email ?? undefined,
    phone: row.phone ?? undefined,
    projectType: row.property_type ?? undefined,
    budgetRange: row.budget_range ?? undefined,
    source: input.sourceForm,
    aiJourneyData: {
      ...details,
      ...(row.interest ? { interest: row.interest } : {}),
      ...(row.message ? { message: row.message.slice(0, 500) } : {}),
    },
  });
}
