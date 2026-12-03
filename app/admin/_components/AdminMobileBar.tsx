"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import AdminNav, { type NavCounts } from "./AdminNav";
import SignOutButton from "./SignOutButton";

export default function AdminMobileBar({
  counts,
  email,
}: {
  counts: NavCounts;
  email: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-[#132B3F]/5 bg-[#F7F4EC]/90 px-4 py-3 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="rounded-xl border border-[#132B3F]/10 bg-white p-2.5 text-[#132B3F] transition-colors hover:bg-[#132B3F]/5 outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/30"
        >
          <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </button>
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <Image
            src="/logo.avif"
            alt="S-Sense Media logo"
            aria-hidden="true"
            width={28}
            height={28}
            title="S-Sense Media"
            className="h-7 w-7"
          />
          <span className="text-sm font-black tracking-tight text-[#132B3F]">
            S-Sense <span className="text-[#FF8A5C]">Admin</span>
          </span>
        </Link>
        <div className="ml-auto">
          <SignOutButton compact />
        </div>
      </header>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="left"
          className="w-[86%] border-r border-[#132B3F]/10 bg-[#F7F4EC] px-4 py-6 sm:max-w-[300px]"
        >
          <SheetHeader className="px-0 pt-0 pb-0">
            <SheetTitle className="flex items-center gap-2.5 text-left">
              <Image
                src="/logo.avif"
                alt="S-Sense Media logo"
                aria-hidden="true"
                width={32}
                height={32}
                title="S-Sense Media"
                className="h-8 w-8"
              />
              <span className="text-base font-black tracking-tight text-[#132B3F]">
                S-Sense <span className="text-[#FF8A5C]">Admin</span>
              </span>
            </SheetTitle>
            <SheetDescription className="sr-only">
              Admin navigation
            </SheetDescription>
          </SheetHeader>

          <nav aria-label="Admin" className="mt-8 flex-1 overflow-y-auto">
            <AdminNav
              counts={counts}
              pillId="admin-nav-pill-mobile"
              onNavigate={() => setOpen(false)}
            />
          </nav>

          <div className="border-t border-[#132B3F]/10 pt-4">
            <p className="truncate px-3 text-xs font-medium text-[#132B3F]/50">
              {email}
            </p>
            <div className="mt-2.5">
              <SignOutButton />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
