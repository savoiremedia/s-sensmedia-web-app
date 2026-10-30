import Image from "next/image";
import Link from "next/link";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { TEAM_MEMBERS } from "@/lib/constant/team";
import { cn } from "@/lib/utils";
import { DoodleLayer, Sparkle } from "@/app/(website)/_components/Doodles";

/** Organic blob shapes - one per card, cycled for variety (pure CSS). */
const BLOB_SHAPES = [
  "rounded-[60%_40%_55%_45%/55%_45%_60%_40%]",
  "rounded-[45%_55%_40%_60%/50%_55%_45%_50%]",
  "rounded-[55%_45%_60%_40%/45%_50%_55%_55%]",
  "rounded-[40%_60%_50%_50%/60%_40%_50%_50%]",
];

const AVATAR_STYLES = [
  { card: "bg-primary", ink: "text-primary-foreground", rotate: "-rotate-2" },
  { card: "bg-[#FFD84D]", ink: "text-[#132B3F]", rotate: "rotate-2" },
  { card: "bg-[#FF8A5C]", ink: "text-white", rotate: "-rotate-1" },
  { card: "bg-[#132B3F]", ink: "text-[#FFF4DE]", rotate: "rotate-1" },
];

export default function TeamGrid() {
  return (
    <section
      className="relative overflow-hidden border-t border-dashed border-[#132B3F]/20 py-16 md:px-10"
      aria-label="Our people"
    >
      <ScrollShape
        rotate={-30}
        drift={-0.05}
        className="absolute top-20 right-[6%] hidden size-5 text-[#FF8A5C]/60 md:block"
      >
        <Sparkle className="doodle-drift size-full" />
      </ScrollShape>
      <DoodleLayer>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-16 left-[8%] hidden size-4 text-[#FFD84D] lg:block"
          style={{ animationDelay: "1.8s" }}
        />
      </DoodleLayer>

      <ScrollStagger className="relative" gap={0.06}>
        <ScrollStaggerItem>
          <p className="inline-flex -rotate-2 items-center rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase shadow-md">
            {TEAM_MEMBERS.length} people
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <h2 className="mt-5 max-w-2xl text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-[#132B3F]">
            The team you&rsquo;ll work with
          </h2>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member, index) => {
              const blob = BLOB_SHAPES[index % BLOB_SHAPES.length];
              const style =
                AVATAR_STYLES[index % AVATAR_STYLES.length];

              return (
                <li
                  key={member.name}
                  className="group text-center"
                >
                  <div className="relative mx-auto aspect-square w-full max-w-40">
                    <div
                      className={cn(
                        "absolute inset-0 shadow-lg transition-transform duration-500 group-hover:-translate-y-1.5",
                        style.card,
                        blob,
                      )}
                    />
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
                        className={cn(
                          "relative -top-2 h-[108%] w-full object-cover object-top grayscale transition-transform duration-500 group-hover:-translate-y-1.5",
                          blob,
                        )}
                      />
                    ) : (
                      <span
                        className={cn(
                          "absolute inset-0 flex items-center justify-center text-5xl font-black sm:text-6xl",
                          style.ink,
                        )}
                      >
                        {member.initials}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-[0.65rem] font-bold tracking-[0.16em] text-[#132B3F]/55 uppercase">
                    {member.role}
                  </p>
                  <p className="mt-1 font-black text-[#132B3F]">{member.name}</p>
                  {member.email && (
                    <Link
                      href={`mailto:${member.email}`}
                      className="mt-1 inline-block break-all text-sm font-medium text-[#132B3F]/60 underline-offset-4 transition-colors hover:text-[#FF8A5C] hover:underline"
                    >
                      {member.email}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
