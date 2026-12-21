import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/consent", () => ({ canTrack: vi.fn().mockResolvedValue(true), readChoice: vi.fn().mockReturnValue("granted"), applySignals: vi.fn() }));

const { insert, invoke } = vi.hoisted(() => ({ insert: vi.fn(), invoke: vi.fn() }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({ insert }),
    functions: { invoke },
  },
}));

import { captureAttribution, getAttribution } from "@/lib/attribution";
import { canTrack } from "@/lib/consent";
import { trackLead, contactMethodForHref } from "@/lib/tracking";
import { submitLead } from "@/lib/leads";

const gtag = vi.fn();
const fbq = vi.fn();

beforeEach(() => {
  window.sessionStorage.clear();
  vi.mocked(canTrack).mockResolvedValue(true);
  insert.mockReset().mockResolvedValue({ error: null });
  invoke.mockReset().mockResolvedValue({ error: null });
  gtag.mockReset();
  fbq.mockReset();
  window.gtag = gtag;
  window.fbq = fbq;
});

describe("campaign attribution", () => {
  it("keeps the UTM tags and click IDs from the landing URL for the session", async () => {
    await captureAttribution(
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

  it("does not lose the tags on a later page load without them", async () => {
    await captureAttribution("?utm_source=meta&fbclid=F1");
    await captureAttribution("");
    expect(getAttribution()).toEqual({ utm_source: "meta", fbclid: "F1" });
  });
});

describe("submitLead", () => {
  it("keeps cinema qualification in the saved row and notification payload", async () => {
    const details = { city: "Bangalore", room_type: "Media room", room_size: "20 × 15 feet" };
    await submitLead({ sourceForm: "Cinema Landing Form", phone: "+919800000000", budgetRange: "₹30–60 lakh", details });
    expect(insert.mock.calls[0][0]).toMatchObject({ budget_range: "₹30–60 lakh", metadata: details });
    expect(invoke).toHaveBeenCalledWith("notify-lead", expect.objectContaining({ body: expect.objectContaining({ budget_range: "₹30–60 lakh", metadata: details }) }));
  });

  it("saves the message, interest, form name and campaign tags with the lead", async () => {
    await captureAttribution("?utm_source=google&utm_campaign=cinema&gclid=G123");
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
    await vi.waitFor(() => expect(gtag).toHaveBeenCalledWith("event", "generate_lead", { form: "Callback Request", send_to: "G-5NGBRRTGZH" }));
    expect(gtag).toHaveBeenCalledWith("event", "conversion", { send_to: "AW-18644713826/Fy3-COHMudAdEOKCv7pF" });
    expect(fbq).toHaveBeenCalledWith("track", "Lead", { content_name: "Callback Request" });
  });

  it("saves and forwards a below-₹15-lakh enquiry without counting it as an ad result", async () => {
    await submitLead({ sourceForm: "Cinema Landing Form", name: "Asha", phone: "+919800000000", budgetRange: "Below ₹15 lakh" });
    await vi.waitFor(() => expect(gtag).toHaveBeenCalledWith("event", "generate_lead", { form: "Cinema Landing Form", send_to: "G-5NGBRRTGZH" }));
    expect(insert).toHaveBeenCalledTimes(1);
    expect(invoke).toHaveBeenCalledWith("notify-lead", expect.objectContaining({ body: expect.objectContaining({ budget_range: "Below ₹15 lakh" }) }));
    expect(gtag).not.toHaveBeenCalledWith("event", "conversion", expect.anything());
    expect(fbq).not.toHaveBeenCalledWith("track", "Lead", expect.anything());
  });

  it("counts a ₹15–30 lakh enquiry as an ad result", async () => {
    await submitLead({ sourceForm: "Cinema Landing Form", name: "Asha", phone: "+919800000000", budgetRange: "₹15–30 lakh" });
    await vi.waitFor(() => expect(gtag).toHaveBeenCalledWith("event", "conversion", { send_to: "AW-18644713826/Fy3-COHMudAdEOKCv7pF" }));
  });

  it("saves an opted-out enquiry without click identifiers or conversion events", async () => {
    vi.mocked(canTrack).mockResolvedValue(false);
    window.sessionStorage.setItem("qubix_attribution", JSON.stringify({ gclid: "old-click", fbclid: "old-meta" }));
    await submitLead({ sourceForm: "Contact Form", phone: "+919800000000" });
    await trackLead("Contact Form");
    expect(insert.mock.calls[0][0]).toMatchObject({ gclid: null, fbclid: null });
    expect(gtag).not.toHaveBeenCalledWith("event", "conversion", expect.anything());
    expect(fbq).not.toHaveBeenCalledWith("track", "Lead", expect.anything());
    expect(invoke).toHaveBeenCalledTimes(1);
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
