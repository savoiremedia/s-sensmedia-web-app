export default function TeamHero() {
  return (
    <section className="relative overflow-hidden px-6  pt-16 pb-10 md:px-10 md:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-muted blur-3xl"
      />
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
    </section>
  );
}
