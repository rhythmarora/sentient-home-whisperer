import { beforeEach, describe, expect, it, vi } from "vitest";

const { insert, invoke } = vi.hoisted(() => ({ insert: vi.fn(), invoke: vi.fn() }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({ insert }),
    functions: { invoke },
  },
}));

import { captureAttribution, getAttribution } from "@/lib/attribution";
import { contactMethodForHref } from "@/lib/tracking";
import { submitLead } from "@/lib/leads";

const gtag = vi.fn();
const fbq = vi.fn();

beforeEach(() => {
  window.sessionStorage.clear();
  insert.mockReset().mockResolvedValue({ error: null });
  invoke.mockReset().mockResolvedValue({ error: null });
  gtag.mockReset();
  fbq.mockReset();
  window.gtag = gtag;
  window.fbq = fbq;
});

describe("campaign attribution", () => {
  it("keeps the UTM tags and click IDs from the landing URL for the session", () => {
    captureAttribution(
      "?utm_source=google&utm_medium=cpc&utm_campaign=cinema&utm_term=home+theatre&utm_content=ad1&gclid=G123&fbclid=F456&other=x",
    );
    expect(getAttribution()).toEqual({
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "cinema",
      utm_term: "home theatre",
      utm_content: "ad1",
      gclid: "G123",
      fbclid: "F456",
    });
  });

  it("does not lose the tags on a later page load without them", () => {
    captureAttribution("?utm_source=meta&fbclid=F1");
    captureAttribution("");
    expect(getAttribution()).toEqual({ utm_source: "meta", fbclid: "F1" });
  });
});

describe("submitLead", () => {
  it("saves the message, interest, form name and campaign tags with the lead", async () => {
    captureAttribution("?utm_source=google&utm_campaign=cinema&gclid=G123");
    await submitLead({
      sourceForm: "Contact Form",
      name: "Asha",
      email: "asha@example.com",
      phone: "+919800000000",
      propertyType: "villa",
      message: "A private cinema for eight",
      interest: "cinema",
    });

    expect(insert).toHaveBeenCalledTimes(1);
    expect(insert.mock.calls[0][0]).toMatchObject({
      name: "Asha",
      email: "asha@example.com",
      phone: "+919800000000",
      property_type: "villa",
      message: "A private cinema for eight",
      interest: "cinema",
      source_form: "Contact Form",
      utm_source: "google",
      utm_campaign: "cinema",
      gclid: "G123",
      fbclid: null,
    });
    expect(invoke).toHaveBeenCalledWith(
      "notify-lead",
      expect.objectContaining({
        body: expect.objectContaining({
          message: "A private cinema for eight",
          interest: "cinema",
          source_form: "Contact Form",
          utm_source: "google",
          gclid: "G123",
        }),
      }),
    );
  });

  it("fires the Google and Meta lead events after a successful save", async () => {
    await submitLead({ sourceForm: "Callback Request", name: "Asha", phone: "+919800000000" });
    expect(gtag).toHaveBeenCalledWith("event", "generate_lead", { form: "Callback Request" });
    expect(fbq).toHaveBeenCalledWith("track", "Lead", { content_name: "Callback Request" });
  });

  it("fails, and neither notifies nor fires lead events, when the save fails", async () => {
    insert.mockResolvedValue({ error: { message: "permission denied" } });
    await expect(
      submitLead({ sourceForm: "Contact Form", name: "Asha", phone: "+919800000000" }),
    ).rejects.toThrow();
    expect(invoke).not.toHaveBeenCalled();
    expect(gtag).not.toHaveBeenCalled();
    expect(fbq).not.toHaveBeenCalled();
  });
});

describe("contact link detection", () => {
  it("recognises phone and WhatsApp links", () => {
    expect(contactMethodForHref("tel:+918050200008")).toBe("phone");
    expect(contactMethodForHref("https://wa.me/918050200008?text=Hi")).toBe("whatsapp");
    expect(contactMethodForHref("/contact")).toBeNull();
  });
});
