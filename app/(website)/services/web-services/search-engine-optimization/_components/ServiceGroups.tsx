import Reveal from "@/components/Reveal";
import { SERVICE_GROUPS } from "@/lib/constant/search-engine-optimization";

export default function ServiceGroups() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            The full suite, in three parts
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            SEO can be complex and slow. We break it into work you can see, in
            an order that compounds.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-4xl border border-border bg-border lg:grid-cols-3">
          {SERVICE_GROUPS.map((group) => (
            <div key={group.title} className="flex flex-col bg-background">
              <div className="border-b border-border px-6 py-6 md:px-7">
                <h3 className="text-[clamp(1.15rem,1.5vw,1.35rem)] leading-tight font-medium tracking-tight">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {group.blurb}
                </p>
              </div>
              <ul className="flex-1">
                {group.items.map(({ name, detail }) => (
                  <li
                    key={name}
                    className="border-b border-border px-6 py-5 last:border-b-0 md:px-7"
                  >
                    <p className="text-sm leading-snug font-medium">{name}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
