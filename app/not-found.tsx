import type { Metadata } from "next";
import NotFoundScene from "@/components/NotFoundScene";

export const metadata: Metadata = {
  title: "Page not found — S-Sense Media",
  description:
    "The page you are looking for does not exist. Head back home or explore our work, services and thinking.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundScene />;
}
