import Reveal from "@/components/Reveal";
import { PAID_VS_ORGANIC } from "@/lib/constant/search-engine-optimization";

export default function PaidVsOrganic() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="max-w-lg text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Where paid search ends, this keeps working
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          We run both, and we'll tell you which one your business needs more of
          right now. Usually it's both - paid for the near term, organic for
          everything after.
        </p>

        <div className="mt-12 overflow-hidden rounded-4xl border border-border">
          <div className="hidden grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] gap-6 border-b border-border bg-muted/30 px-6 py-4 md:grid md:px-8">
            <span aria-hidden="true" />
            <span className="text-sm font-medium">Paid search</span>
            <span className="text-sm font-medium">Organic search</span>
          </div>

          {PAID_VS_ORGANIC.map(({ dimension, paid, organic }, index) => (
            <div
              key={dimension}
              className={
                index < PAID_VS_ORGANIC.length - 1
                  ? "grid gap-1 border-b border-border px-6 py-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6 md:px-8"
                  : "grid gap-1 px-6 py-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6 md:px-8"
              }
            >
              <p className="text-sm font-medium">{dimension}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {paid}
              </p>
              <p className="text-sm leading-relaxed">{organic}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
