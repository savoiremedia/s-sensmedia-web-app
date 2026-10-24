import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";

export default function TeamHero() {
  return (
    <section className="relative isolate overflow-hidden px-6 pb-10 md:px-10">
      <Reveal>
        <HeroBackdrop accent />
        <div className="relative">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">
            Work with us
          </p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.05] font-semibold tracking-tight">
            The people{" "}
            <span className="text-muted-foreground">behind the work.</span>
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
            We&rsquo;re a small, fast-moving team of designers, marketers and
            builders in Mumbai. Here&rsquo;s who you&rsquo;d be working with.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
