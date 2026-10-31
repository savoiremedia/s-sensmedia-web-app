import Image from "next/image";
import Link from "next/link";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { TEAM_MEMBERS } from "@/lib/constant/team";
import { cn } from "@/lib/utils";

const BLOB_SHAPES = [
  "rounded-[60%_40%_55%_45%/55%_45%_60%_40%]",
  "rounded-[45%_55%_40%_60%/50%_55%_45%_50%]",
  "rounded-[55%_45%_60%_40%/45%_50%_55%_55%]",
  "rounded-[40%_60%_50%_50%/60%_40%_50%_50%]",
];

const BLOB_COLORS = [
  "bg-[#FF8A5C]/80",
  "bg-[#FFD84D]/85",
  "bg-[#132B3F]/80",
  "bg-[#132B3F]/60",
];

export default function TeamGrid() {
  return (
    <section className="border-t py-16 md:px-10">
      <ScrollStagger className="mx-auto max-w-7xl">
        <div className="text-center lg:mx-auto lg:max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF8A5C]">
            Our people
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-[#132B3F]">
            The team you&rsquo;ll work with
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, index) => (
            <ScrollStaggerItem
              key={member.name}
              className="text-center"
              y={40}
            >
              <div className="relative mx-auto aspect-square w-full max-w-52">
                <div
                  className={cn(
                    "absolute inset-0 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-2 motion-reduce:transition-none",
                    BLOB_SHAPES[index % BLOB_SHAPES.length],
                    BLOB_COLORS[index % BLOB_COLORS.length],
                  )}
                />
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
                    className="relative -top-2 h-[108%] w-full object-cover object-top grayscale transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-2 motion-reduce:transition-none"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center text-5xl font-black text-[#132B3F]/80 sm:text-6xl"
                  >
                    {member.initials}
                  </span>
                )}
              </div>

              <div className="mt-5">
                <p className="text-[0.65rem] font-bold tracking-[0.18em] text-[#FF8A5C] uppercase">
                  {member.role}
                </p>
                <p className="mt-1 text-lg font-black tracking-tight text-[#132B3F]">
                  {member.name}
                </p>
                {member.email && (
                  <Link
                    href={`mailto:${member.email}`}
                    className="mt-1 inline-block break-all text-sm font-medium text-[#132B3F]/60 underline-offset-4 transition-colors hover:text-[#132B3F] hover:underline"
                  >
                    {member.email}
                  </Link>
                )}
              </div>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
