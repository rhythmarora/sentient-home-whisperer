# Project rules

- Every enquiry form submits through `submitLead` in `src/lib/leads.ts` (save to `leads`, then conversion events, `notify-lead`, Zoho SalesIQ); never call `notify-lead` or Zoho directly from a form. Why: one path keeps saving, attribution and tracking identical across forms.
- `notify-lead` only forwards an already-saved lead to MDash; it does not write to the database. Why: the browser saves first, so a second insert would duplicate leads.

- All optional analytics and advertising use `src/lib/consent.ts` permission checks; one shared Google tag serves GA4 and Google Ads. Why: regional choices and withdrawals must control every reporting path without duplicate installations.

- Contact-detail rules live in `src/lib/contactChecks.ts` and are enforced inside `submitLead`; the same rules are repeated in `notify-lead` and in the `validate_lead_contact` insert trigger on `leads`, so change all three together. Why: the browser writes to `leads` directly, so only the trigger and the function stop a bypassed form.
