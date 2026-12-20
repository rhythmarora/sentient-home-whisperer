import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { LegacyHomeTheatreRedirect } from "@/components/LegacyHomeTheatreRedirect";

afterEach(cleanup);

function Destination() {
  const { pathname, search, hash } = useLocation();
  return <output aria-label="Destination">{pathname}{search}{hash}</output>;
}

describe("legacy home theatre links", () => {
  it.each(["/home-theatres", "/home-theatres/"])("sends %s to the current page", async (address) => {
    render(<MemoryRouter initialEntries={[address]}><Routes>
      <Route path="/home-theatres" element={<LegacyHomeTheatreRedirect />} />
      <Route path="/home-theatre" element={<Destination />} />
    </Routes></MemoryRouter>);
    expect(await screen.findByLabelText("Destination")).toHaveTextContent(/^\/home-theatre$/);
  });

  it("keeps campaign details and section links", async () => {
    render(<MemoryRouter initialEntries={["/home-theatres/?utm_source=google&gclid=example#cinema-offering"]}><Routes>
      <Route path="/home-theatres" element={<LegacyHomeTheatreRedirect />} />
      <Route path="/home-theatre" element={<Destination />} />
    </Routes></MemoryRouter>);
    expect(await screen.findByLabelText("Destination")).toHaveTextContent("/home-theatre?utm_source=google&gclid=example#cinema-offering");
  });
});