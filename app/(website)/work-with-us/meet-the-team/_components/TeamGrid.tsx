import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { TEAM_MEMBERS } from "@/lib/constant/team";

/** Organic blob shapes - one per card, cycled for variety (pure CSS). */
const BLOB_SHAPES = [
  "rounded-[60%_40%_55%_45%/55%_45%_60%_40%]",
  "rounded-[45%_55%_40%_60%/50%_55%_45%_50%]",
  "rounded-[55%_45%_60%_40%/45%_50%_55%_55%]",
  "rounded-[40%_60%_50%_50%/60%_40%_50%_50%]",
];

export default function TeamGrid() {
  return (
    <section className="border-t  py-16 md:px-10">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">
          Our people
        </p>
        <h2 className="mt-3 max-w-2xl text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          The team you&rsquo;ll work with
        </h2>

        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, index) => (
            <li key={member.name} className="group text-center">
              <div className="relative mx-auto aspect-square w-full max-w-52">
                <div
                  className={`absolute inset-0 bg-muted transition-transform duration-500 group-hover:-translate-y-1.5 ${BLOB_SHAPES[index % BLOB_SHAPES.length]}`}
                />
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
                    className={`relative -top-2 h-[108%] w-full object-cover object-top grayscale transition-transform duration-500 group-hover:-translate-y-1.5 ${BLOB_SHAPES[index % BLOB_SHAPES.length]}`}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center text-5xl font-black text-foreground/80 sm:text-6xl"
                  >
                    {member.initials}
                  </span>
                )}
              </div>

              <p className="mt-5 text-xs text-muted-foreground">
                {member.role}
              </p>
              <p className="mt-1 font-semibold">{member.name}</p>
              {member.email && (
                <Link
                  href={`mailto:${member.email}`}
                  className="mt-1 inline-block break-all text-sm font-medium text-foreground/60 underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  {member.email}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
