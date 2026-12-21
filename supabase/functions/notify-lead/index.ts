import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';

// The website saves each lead to the leads table first, then calls this function
// to forward it to MDash (which also posts the Zoho Cliq notification).
const text = (max: number) => z.string().trim().max(max).nullish();

// Same rules as src/lib/contactChecks.ts and the leads table trigger: a junk number is never forwarded.
const phoneLooksReal = (value: string | null | undefined): boolean => {
  const phone = (value ?? '').trim();
  if (!phone) return true;
  if (!/^[+\d\s().-]+$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return false;
  let national = digits.replace(/^0+/, '');
  if (national.length === 12 && national.startsWith('91')) national = national.slice(2);
  if (new Set(national).size < 3) return false;
  return !'01234567890123456789'.includes(national) && !'98765432109876543210'.includes(national);
};
const emailLooksReal = (value: string | null | undefined): boolean => {
  const email = (value ?? '').trim();
  return !email || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
};

const LeadSchema = z
  .object({
    name: text(100),
    email: text(255).refine(emailLooksReal, 'Invalid email address'),
    phone: text(30).refine(phoneLooksReal, 'Invalid phone number'),
    property_type: text(100),
    project_type: text(100),
    budget_range: text(100),
    message: text(2000),
    interest: text(200),
    source_form: text(120),
    source: text(120),
    page_path: text(500),
    utm_source: text(500),
    utm_medium: text(500),
    utm_campaign: text(500),
    utm_term: text(500),
    utm_content: text(500),
    gclid: text(500),
    fbclid: text(500),
    metadata: z.object({
      city: z.string().trim().min(2).max(100).optional(),
      room_type: z.enum(['Dedicated cinema', 'Media room', 'Living room', 'Need guidance']).optional(),
      room_size: z.string().trim().min(1).max(100).optional(),
    }).catchall(z.unknown()).nullish(),
  })
  .refine((v) => !!(v.source_form || v.source), { message: 'source_form is required', path: ['source_form'] });

const MDASH_INGEST_URL = 'https://qcmmycttkcdvounokbca.supabase.co/functions/v1/ingest-lead';
const MDASH_INGEST_TOKEN = Deno.env.get('MDASH_INGEST_TOKEN');

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    let raw: unknown;
    try {
      raw = await req.json();
    } catch {
      return json({ error: 'Invalid JSON' }, 400);
    }
    const parsed = LeadSchema.safeParse(raw);
    if (!parsed.success) {
      return json({ error: parsed.error.flatten().fieldErrors }, 400);
    }
    const lead = parsed.data;
    const source = lead.source_form || lead.source!;
    const propertyType = lead.property_type || lead.project_type || undefined;

    // Everything without a field of its own on the MDash side travels in metadata.
    const metadata: Record<string, unknown> = { ...(lead.metadata ?? {}) };
    const extras: Record<string, string | null | undefined> = {
      interest: lead.interest,
      page_path: lead.page_path,
      utm_source: lead.utm_source,
      utm_medium: lead.utm_medium,
      utm_campaign: lead.utm_campaign,
      utm_term: lead.utm_term,
      utm_content: lead.utm_content,
      gclid: lead.gclid,
      fbclid: lead.fbclid,
    };
    for (const [key, value] of Object.entries(extras)) {
      if (value) metadata[key] = value;
    }

    if (!MDASH_INGEST_TOKEN) {
      console.warn('MDASH_INGEST_TOKEN not configured');
      return json({ ok: true, forwarded: false }, 200);
    }

    let forwarded = false;
    try {
      const res = await fetch(MDASH_INGEST_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-webhook-token': MDASH_INGEST_TOKEN,
        },
        body: JSON.stringify({
          name: lead.name ?? undefined,
          email: lead.email ?? undefined,
          phone: lead.phone ?? undefined,
          source,
          brand: 'Qubix',
          assigned_to: 'Residential Team',
          message: lead.message ?? undefined,
          project_type: propertyType,
          budget_range: lead.budget_range ?? undefined,
          metadata,
        }),
      });
      forwarded = res.ok;
      if (!res.ok) {
        console.error('MDash ingest non-200:', res.status, await res.text());
      }
    } catch (e) {
      console.error('MDash ingest error:', e);
    }

    return json({ ok: true, forwarded }, 200);
  } catch (err) {
    console.error('notify-lead error:', err);
    return json({ error: 'Internal error' }, 500);
  }
});
