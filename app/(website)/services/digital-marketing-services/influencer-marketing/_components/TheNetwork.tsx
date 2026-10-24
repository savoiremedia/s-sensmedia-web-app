import Reveal from "@/components/Reveal";
import { NETWORK_CATEGORIES } from "@/lib/constant/influencer-marketing";

export default function TheNetwork() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            A network across industries and platforms
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
            We work with a diverse range of influencers - from micro-creators
            with loyal niche followings to established voices - so the right one
            exists for your audience, whatever you sell.
          </p>
        </div>

        <div className="mx-auto mt-10 flex max-w-5xl flex-wrap items-baseline justify-center gap-x-10 gap-y-3">
          {NETWORK_CATEGORIES.map((category) => (
            <span
              key={category}
              className={`text-[clamp(1.5rem,3.4vw,2.75rem)] font-medium tracking-tight ${
                category === "And more" ? "text-muted-foreground" : ""
              }`}
            >
              {category}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
