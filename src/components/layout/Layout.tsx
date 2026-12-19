import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { MobileContactBar } from "./MobileContactBar";
import { useZohoSalesIQ } from "@/hooks/useZohoSalesIQ";

export default function Layout({ children }: { children: ReactNode }) {
  useZohoSalesIQ();

  return (
    <div className="min-h-screen bg-background pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <MobileContactBar />
    </div>
  );
}
