import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { submitLead } = vi.hoisted(() => ({ submitLead: vi.fn() }));
vi.mock("@/lib/leads", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/leads")>(),
  submitLead,
}));

import { CinemaEnquiryForm } from "@/pages/HomeTheatre";

beforeEach(() => { submitLead.mockReset(); });
afterEach(cleanup);

function fillAndSubmit() {
  render(<MemoryRouter><CinemaEnquiryForm /></MemoryRouter>);
  fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Asha" } });
  fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "+919800000000" } });
  fireEvent.change(screen.getByLabelText(/Tell us about your room/), { target: { value: "A cinema for six in our Bangalore home" } });
  fireEvent.submit(screen.getByRole("form", { name: "Cinema enquiry" }));
}

describe("cinema project enquiries", () => {
  it("sends the project details through the shared lead path with cinema interest", async () => {
    submitLead.mockResolvedValue(undefined);
    fillAndSubmit();
    await waitFor(() => expect(submitLead).toHaveBeenCalledWith({
      sourceForm: "Cinema Landing Form",
      name: "Asha",
      phone: "+919800000000",
      message: "A cinema for six in our Bangalore home",
      interest: "cinema",
    }));
  });

  it("does not show the thank-you until saving has succeeded", async () => {
    let finish: () => void;
    submitLead.mockImplementation(() => new Promise<void>((resolve) => { finish = resolve; }));
    fillAndSubmit();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sending your request…" })).toBeDisabled();
    finish!();
    await waitFor(() => expect(screen.getByRole("status")).toBeInTheDocument());
    expect(screen.queryByRole("form")).not.toBeInTheDocument();
  });

  it("keeps the form and shows phone and WhatsApp help when saving fails", async () => {
    submitLead.mockRejectedValue(new Error("Could not save"));
    fillAndSubmit();
    const alert = await screen.findByRole("alert");
    expect(alert.querySelector('a[href="tel:+918050200008"]')).not.toBeNull();
    expect(alert.querySelector('a[href="https://wa.me/918050200008"]')).not.toBeNull();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("form", { name: "Cinema enquiry" })).toBeInTheDocument();
  });
});