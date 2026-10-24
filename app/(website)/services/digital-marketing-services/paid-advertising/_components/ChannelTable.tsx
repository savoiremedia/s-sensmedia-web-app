import Reveal from "@/components/Reveal";
import { CHANNELS } from "@/lib/constant/paid-advertising";

const COLUMNS =
  "md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.7fr)_minmax(0,1.6fr)] md:gap-8";

export default function ChannelTable() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          One audience, many channels
        </h2>
        <p className="mt-4 max-w-xl  leading-relaxed text-muted-foreground">
          Where your ads run depends on where your audience pays attention - the
          multi-channel approach, made concrete.
        </p>

        <div className="mt-10 ">
          <div
            className={`hidden border-b border-border pb-3 text-sm text-muted-foreground md:grid ${COLUMNS}`}
          >
            <span>Channel</span>
            <span>Format</span>
            <span>What it&rsquo;s for</span>
          </div>
          {CHANNELS.map(({ channel, format, bestFor }) => (
            <div
              key={channel}
              className={`grid gap-1 border-b border-border py-5 ${COLUMNS}`}
            >
              <span className="font-semibold tracking-tight">{channel}</span>
              <span className="text-sm text-muted-foreground">{format}</span>
              <span className="text-muted-foreground">{bestFor}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
