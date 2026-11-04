import { cn } from "@/lib/utils";
import { HOME_MEDIA } from "@/lib/media";

type CrossedRibbonsProps = {
  words?: readonly string[];
  className?: string;
};

export default function CrossedRibbons({
  words = HOME_MEDIA.ribbonWords,
  className,
}: CrossedRibbonsProps) {
  const half = (
    <>
      {words.map((word) => (
        <span key={word} className="flex items-center gap-6 pr-6">
          <span>{word}</span>
          <span className="text-[0.5em] opacity-50">/</span>
        </span>
      ))}
    </>
  );

  const strip = (reverse: boolean, duration: string) => (
    <div
      className="flex w-max items-center py-4 text-[clamp(1.6rem,5vw,3.5rem)] leading-none font-black tracking-tight whitespace-nowrap uppercase motion-reduce:paused"
      style={{
        animation: `brand-marquee ${duration} linear infinite${reverse ? " reverse" : ""}`,
      }}
    >
      <div className="flex shrink-0 items-center gap-6">
        {half}
        {half}
      </div>
    </div>
  );

  return (
    <section
      aria-hidden="true"
      className={cn("relative overflow-hidden py-16 md:py-20", className)}
    >
      <div className="relative h-32 md:h-44">
        <div className="absolute top-1/2 left-1/2 w-[130vw] -translate-x-1/2 -translate-y-1/2 rotate-3 overflow-hidden border-y-4 border-foreground bg-foreground text-background shadow-md md:shadow-xl">
          {strip(false, "46s")}
        </div>
        <div className="absolute top-1/2 left-1/2 w-[130vw] -translate-x-1/2 -translate-y-1/2 -rotate-3 overflow-hidden border-y-4 border-foreground bg-primary text-primary-foreground shadow-md md:shadow-xl">
          {strip(true, "38s")}
        </div>
      </div>
    </section>
  );
}
