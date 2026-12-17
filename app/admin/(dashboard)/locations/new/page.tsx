import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import LocationForm from "../_components/LocationForm";

export const metadata: Metadata = {
  title: "New location — S-Sense Media",
  robots: { index: false, follow: false },
};

export const instant = false;

export default function NewLocationPage() {
  return (
    <div className="grid gap-8">
      <div>
        <Link
          href="/admin/locations"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#132B3F]/55 transition-colors hover:text-[#132B3F]"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Locations
        </Link>
        <p className="mt-4 text-xs font-bold tracking-[0.2em] text-[#FF8A5C] uppercase">
          SEO
        </p>
        <h1 className="mt-2 text-[clamp(1.9rem,4vw,2.75rem)] leading-none font-black tracking-tight text-[#132B3F]">
          New location
        </h1>
        <p className="mt-2 max-w-[62ch] text-sm text-[#132B3F]/55">
          Add a city or area, pick the services it should publish for, then set
          the SEO for each service on the next screen.
        </p>
      </div>

      <div className="max-w-3xl rounded-3xl border border-[#132B3F]/8 bg-white p-5 sm:p-7">
        <LocationForm />
      </div>
    </div>
  );
}
