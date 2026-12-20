import { render, screen, within, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, describe, expect, it } from "vitest";
import { HomeTheatreCost } from "@/pages/HomeTheatreCost";

afterEach(cleanup);

// Ranges confirmed by the owner on 20 Dec 2026.
const expected: Array<[string, string]> = [
  ["Tier D: Media Room / Living Cinema", "₹15 lakh – ₹25 lakh"],
  ["Tier C: Performance Private Cinema", "₹30 lakh – ₹50 lakh"],
  ["Tier B: Reference Cinema", "₹60 lakh – ₹1.2 crore"],
  ["Tier A: Masterpiece / Commercial DCI-Grade", "₹1.5 crore – ₹3 crore"],
  ["Tier S: Sovereign / Constellation", "₹3 crore – ₹5 crore+"],
];

describe("home theatre cost guide", () => {
  it("shows the owner's five tiers with their starting investment ranges", () => {
    render(<HelmetProvider><MemoryRouter><HomeTheatreCost /></MemoryRouter></HelmetProvider>);
    for (const [label, range] of expected) {
      const tier = screen.getByRole("article", { name: label });
      expect(within(tier).getByText(range)).toBeInTheDocument();
    }
    expect(screen.getAllByRole("article")).toHaveLength(5);
  });
});
