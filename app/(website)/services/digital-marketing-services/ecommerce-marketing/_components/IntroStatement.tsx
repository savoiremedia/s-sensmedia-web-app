import Reveal from "@/components/Reveal";

export default function IntroStatement() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-x-14">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] font-medium tracking-tight lg:col-span-8">
            Your one-stop shop for e-commerce marketing.
          </h2>
          <p className="leading-relaxed text-muted-foreground lg:col-span-4 lg:pt-2">
            Campaigns, storytelling and conversion optimization - everything
            that moves product, under one roof.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
