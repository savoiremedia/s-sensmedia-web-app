import type { ReactNode } from "react";
import FloatingCta from "@/components/FloatingCta";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import VisitPopup from "@/components/VisitPopup";

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function WebsiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const year = await getCopyrightYear();

  return (
    <>
      <Navbar />
      <FloatingCta />
      <VisitPopup />
      <main className="flex-1 p-5">{children}</main>
      <Footer year={year} />
    </>
  );
}
