import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/consent", () => ({ canTrack: vi.fn().mockResolvedValue(true), readChoice: vi.fn().mockReturnValue("granted"), applySignals: vi.fn() }));

const { insert, invoke } = vi.hoisted(() => ({ insert: vi.fn(), invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: () => ({ insert }), functions: { invoke } },
}));

import { emailProblem, LeadValidationError, nameProblem, phoneProblem } from "@/lib/contactChecks";
import { submitLead } from "@/lib/leads";

const gtag = vi.fn();

beforeEach(() => {
  insert.mockReset().mockResolvedValue({ error: null });
  invoke.mockReset().mockResolvedValue({ error: null });
  gtag.mockReset();
  window.gtag = gtag;
});

describe("phone number check", () => {
  it.each(["9845012345", "+91 98450 12345", "098450-12345", "080 4123 4567", "+44 20 7946 0958", "(080) 4123.4567"])("accepts %s", (phone) => {
    expect(phoneProblem(phone)).toBeNull();
  });

  it.each([
    ["letters", "Lllllkkkkl"],
    ["letters mixed with digits", "98450abcde"],
    ["too short", "98450123"],
    ["too long", "1234567890123456"],
    ["one repeated digit", "0000000000"],
    ["one repeated digit with country code", "+91 9999999999"],
    ["two alternating digits", "9090909090"],
    ["a counting sequence", "1234567890"],
    ["a reverse sequence", "9876543210"],
  ])("rejects %s", (_label, phone) => {
    expect(phoneProblem(phone)).not.toBeNull();
  });

  it("leaves an empty phone to the form's own required rule", () => {
    expect(phoneProblem("")).toBeNull();
  });
});

describe("email and name checks", () => {
  it("rejects an email without a domain and accepts a normal one", () => {
    expect(emailProblem("asha@")).not.toBeNull();
    expect(emailProblem("asha@example.com")).toBeNull();
  });

  it("rejects a name with no letters", () => {
    expect(nameProblem("12345")).not.toBeNull();
    expect(nameProblem("Asha")).toBeNull();
  });
});

describe("submitLead with junk contact details", () => {
  it("does not save, notify the team or count a conversion", async () => {
    await expect(submitLead({ sourceForm: "Cinema Landing Form", name: "lkklklklllli", phone: "Lllllkkkkl" })).rejects.toBeInstanceOf(LeadValidationError);
    expect(insert).not.toHaveBeenCalled();
    expect(invoke).not.toHaveBeenCalled();
    expect(gtag).not.toHaveBeenCalled();
  });

  it("still saves a lead with a real number", async () => {
    await submitLead({ sourceForm: "Cinema Landing Form", name: "Asha", phone: "+91 98450 12345" });
    expect(insert).toHaveBeenCalledTimes(1);
  });
});
