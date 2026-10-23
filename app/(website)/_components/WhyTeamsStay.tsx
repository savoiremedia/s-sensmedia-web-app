import { WHY_CHOOSE_US } from "@/lib/constant/story";

export default function WhyTeamsStay() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <div className="max-w-2xl">
        <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Why teams stay.
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Four things that tend to make the difference.
        </p>
      </div>

      <div className="mt-10 grid gap-x-12 gap-y-10 md:mt-14 md:grid-cols-2">
        {WHY_CHOOSE_US.map((reason) => (
          <div key={reason.title} className="border-t border-border pt-5">
            <h3 className="text-lg font-semibold tracking-tight">
              {reason.title}
            </h3>
            <p className="mt-2 max-w-lg leading-relaxed text-muted-foreground">
              {reason.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
