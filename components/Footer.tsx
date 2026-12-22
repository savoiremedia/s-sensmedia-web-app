"use client";

import { Button } from "@base-ui/react";
import { cn } from "cn";
import { useLenis } from "lenis/react";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaPhone, FaPhoneAlt } from "react-icons/fa";
import { NAVBAR_MENU, type NavbarItem, SOCIALS } from "@/lib/constant";
import { submitLead } from "@/lib/lead";

const hasNestedGroups = (item: NavbarItem) =>
  item.subMenu?.some((sub) => Boolean(sub.subMenu?.length)) ?? false;

const collectLinks = (items: NavbarItem[]): { name: string; link: string }[] =>
  items.flatMap((item) =>
    item.subMenu?.length
      ? collectLinks(item.subMenu)
      : item.link
        ? [{ name: item.name, link: item.link }]
        : [],
  );

const companyLinks = collectLinks(
  NAVBAR_MENU.filter((item) => !hasNestedGroups(item)),
);

const serviceColumns = NAVBAR_MENU.filter(hasNestedGroups).flatMap((item) =>
  (item.subMenu ?? []).map((group) => ({
    title: group.name,
    links: collectLinks([group]),
  })),
);

const FOOTER_COLUMNS = [
  { title: "Company", links: companyLinks },
  ...serviceColumns,
];

export default function Footer({ year }: { year: number }) {
  const [subscribed, setSubscribed] = useState(false);
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0);
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-auto rounded-t-4xl bg-foreground text-background">
      <div className="relative overflow-hidden border-b border-background/10 px-6 py-14 md:px-10 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-background/10 blur-3xl"
        />
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="mt-6 max-w-3xl text-[clamp(2rem,5.5vw,4.25rem)] leading-[1.05] font-semibold tracking-tight">
              Have an idea?{" "}
              <span className="text-background/45">
                Let&rsquo;s bring it to real world.
              </span>
            </h2>
          </div>

          <Link
            href="/contact-us"
            className="group inline-flex shrink-0 items-center gap-4"
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase">
              Start a project
            </span>
            <span className="flex size-14 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:scale-105">
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>
      </div>

      <div className="grid gap-12 px-6 py-14 md:px-10 xl:grid-cols-6">
        <div className="xl:col-span-2">
          <Link
            href="/"
            className="inline-flex items-center gap-3 bg-white rounded-full p-2"
          >
            <Image src="/logo.avif" alt="Sensmedia" width={50} height={50} />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-background/60">
            A full-stack creative studio crafting brands, campaigns and web
            experiences that move people - and metrics.
          </p>

          <form
            onSubmit={async (event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const input = form.elements.namedItem(
                "footer-phone",
              ) as HTMLInputElement | null;
              await submitLead("footer-phone", {
                phone: input?.value.trim(),
              });
              setSubscribed(true);
            }}
            className="mt-8 flex w-full max-w-sm items-center gap-2 rounded-4xl border border-background/15 bg-background/5 p-1.5 pl-4 transition-colors focus-within:border-background/40"
          >
            <FaPhoneAlt
              aria-hidden="true"
              className="size-4 text-background/50"
            />
            <label htmlFor="footer-phone" className="sr-only">
              Phone number
            </label>
            <input
              id="footer-phone"
              name="footer-phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+91"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-background/40"
            />
            <Button
              type="submit"
              className="rounded-4xl cursor-pointer bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-background/85"
            >
              Subscribe
            </Button>
          </form>
          <output
            className={cn(
              "mt-3 block text-xs text-background/60 transition-opacity",
              subscribed ? "opacity-100" : "opacity-0",
            )}
          >
            Thanks - we&rsquo;ll keep you posted.
          </output>

          <div className="mt-8 flex items-center gap-3">
            {SOCIALS.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-background/15 text-background/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-background/40 hover:text-background"
              >
                <span className="sr-only">{social.name}</span>

                {social.icon({
                  "aria-hidden": true,
                  className: "size-4",
                })}
              </Link>
            ))}
          </div>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="items-baseline gap-2 text-sm font-semibold">
              {column.title}
            </h3>
            <ul className="mt-5">
              {column.links.map((link) => (
                <li key={link.link}>
                  <Link
                    href={link.link}
                    className="group flex items-center justify-between gap-3 border-b border-background/5 py-2.5 text-sm text-background/60 transition-colors hover:text-background"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
              
            </ul>
          </nav>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none overflow-hidden px-6 select-none"
      >
        <p className="translate-y-[18%] bg-linear-to-b from-background/20 to-transparent bg-clip-text text-center text-[clamp(2.5rem,13vw,11rem)] leading-none font-black tracking-tighter text-transparent">
          S-SENSEMEDIA
        </p>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-background/10 px-6 py-6 text-xs text-background/50 md:flex-row md:px-10">
        <p>© {year} S-SENSEMEDIA. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <MapPin aria-hidden="true" className="size-3.5" />
            Ambernath, Mumbai, India
          </span>
        
          <Button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-background cursor-pointer"
          >
            Back to top
            <ArrowUp className="size-3.5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
