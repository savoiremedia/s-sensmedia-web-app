import { MapPin } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { getService } from "@/lib/constant/services";
import { getLocationsForService } from "@/lib/locations/public";

/**
 * "Locations we serve" internal-link block so location pages are discoverable
 * from their parent service page (and vice versa). Renders nothing when the
 * service has no published locations or the database is unreachable.
 *
 * `use cache` puts the block in the static shell of the (Partial Prerendered)
 * service pages, so it is present in the first HTML response instead of
 * streaming in as a hole. Admin saves revalidate the service paths, which
 * invalidates these entries.
 */
export default async function LocationLinks({
  serviceSlug,
  locationSlug,
}: {
  serviceSlug: string;
  locationSlug?: string;
}) {
  "use cache";
  try {
    const service = getService(serviceSlug);
    if (!service) return null;

    const locations = await getLocationsForService(serviceSlug);
    if (locations.length === 0) return null;


    return (
      <section className="border-t py-16 md:px-10 md:py-20">
        <Reveal y={20}>
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            {service.label} in the locations we serve
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-8 flex flex-wrap gap-3">
         
            {locations.map((location) => {
              const href = `${service.path}/${location.slug}`;
              const current = location.slug === locationSlug;
              return (
                <li key={location.slug}>
                  <Link
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className={`inline-flex items-center gap-2 rounded-full  px-4 py-2 text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
                      current
                        ? "hover:bg-primary/20 shadow bg-primary/10 text-primary"
                        : "border-border hover:border-primary hover:text-primary"
                    }`}
                  >
                    <MapPin aria-hidden="true" className="size-4" />
                    {service.label} in {location.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </section>
    );
  } catch {
    return null;
  }
}
