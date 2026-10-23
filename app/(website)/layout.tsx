import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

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
      <main className="flex-1 p-5">{children}</main>
      <Footer year={year} />
    </>
  );
}
