import { beforeEach, describe, expect, it, vi } from "vitest";

beforeEach(() => {
  vi.resetModules(); localStorage.clear(); sessionStorage.clear();
  Object.defineProperty(navigator, "globalPrivacyControl", { value: false, configurable: true });
  window.gtag = vi.fn();
  Object.defineProperty(AbortSignal, "timeout", { value: () => new AbortController().signal, configurable: true });
});

async function region(country: string) {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${location.hostname}\nloc=${country}\n` }));
  return import("@/lib/consent");
}

describe("regional consent", () => {
  it("does not ask visitors in India and permits ordinary measurement", async () => {
    const c = await region("IN");
    expect(await c.needsAnswer(["analytics", "advertising"])).toBe(false);
    expect(await c.canTrack("advertising")).toBe(true);
  });
  it.each(["DE", "GB", "CH", "CA"])("asks visitors in %s and blocks until answered", async (country) => {
    const c = await region(country);
    expect(await c.needsAnswer(["analytics", "advertising"])).toBe(true);
    expect(await c.canTrack("advertising")).toBe(false);
  });
  it("keeps analytics and advertising choices separate and applies withdrawal", async () => {
    const c = await region("GB");
    c.saveChoices({ analytics: "granted", advertising: "denied" });
    expect(await c.canTrack("analytics")).toBe(true);
    expect(await c.canTrack("advertising")).toBe(false);
    c.saveChoices({ advertising: "granted" });
    expect(await c.canTrack("advertising")).toBe(true);
    c.saveChoices({ advertising: "denied" });
    expect(await c.canTrack("advertising")).toBe(false);
  });
  it("honours a browser privacy signal over saved acceptance even in India", async () => {
    const c = await region("IN");
    c.saveChoices({ advertising: "granted" });
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true, configurable: true });
    expect(await c.canTrack("advertising")).toBe(false);
    expect(await c.needsAnswer(["advertising"])).toBe(false);
  });
  it("asks when the region cannot be verified", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("unavailable")));
    const c = await import("@/lib/consent");
    expect(await c.canTrack("advertising")).toBe(false);
    expect(await c.needsAnswer(["advertising"])).toBe(true);
  });
});
