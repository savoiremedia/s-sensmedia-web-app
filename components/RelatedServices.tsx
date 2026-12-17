import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { NAVBAR_MENU, type NavbarItem } from "@/lib/constant";

type RelatedServicesGroup = {
  prefix: string;
  label: string;
};

const DEFAULT_GROUP: RelatedServicesGroup = {
  prefix: "/services/business-services/",
  label: "Other business services",
};

/** Collects every link under a nav group, at any depth. */
function collectGroup(items: NavbarItem[], prefix: string): NavbarItem[] {
  const found: NavbarItem[] = [];
  for (const item of items) {
    if (item.link?.startsWith(prefix)) {
      found.push(item);
    }
    if (item.subMenu) {
      found.push(...collectGroup(item.subMenu, prefix));
    }
  }
  return found;
}

/** Cross-links to the sibling pages of the current service. */
export default function RelatedServices({
  current,
  group = DEFAULT_GROUP,
  locationSlug,
}: {
  current: string;
  group?: RelatedServicesGroup;
  /** When set, sibling links stay inside the same location. */
  locationSlug?: string;
}) {
  const siblings = collectGroup(NAVBAR_MENU, group.prefix).filter(
    (item) => item.link !== current,
  );

  if (siblings.length === 0) {
    return null;
  }

  const hrefFor = (href?: string) =>
    href && locationSlug ? `${href}/${locationSlug}` : (href ?? "#");
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal y={20}>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          {group.label}
        </h2>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-8 ">
          {siblings.map((sibling) => (
            <Link
              key={sibling.link}
              href={hrefFor(sibling.link)}
              className="group flex items-baseline justify-between rounded-sm border-t border-border py-5 transition-colors outline-none hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <span className="text-xl font-medium tracking-tight">
                {sibling.name}
              </span>
              <span className="flex flex-col ">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  View service <ArrowUpRight size={16} />
                </span>
                <span className="w-0 bg-primary transition-all duration-300 ease-in group-hover:w-full h-px" />
              </span>
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
