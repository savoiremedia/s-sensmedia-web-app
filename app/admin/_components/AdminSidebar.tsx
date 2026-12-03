"use client";

import Image from "next/image";
import Link from "next/link";
import AdminNav, { type NavCounts } from "./AdminNav";
import SignOutButton from "./SignOutButton";

export default function AdminSidebar({
  counts,
  email,
}: {
  counts: NavCounts;
  email: string;
}) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col border-r border-[#132B3F]/5 bg-[#F7F4EC] px-4 py-6 lg:flex">
      <Link
        href="/admin/dashboard"
        className="flex items-center gap-2.5 rounded-xl px-2 py-1 outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/30"
      >
        <Image
          src="/logo.avif"
          alt="S-Sense Media logo"
          aria-hidden="true"
          width={36}
          height={36}
          title="S-Sense Media"
          className="h-9 w-9"
        />
        <span className="text-base leading-none font-black tracking-tight text-[#132B3F]">
          S-Sense <span className="text-[#FF8A5C]">Admin</span>
        </span>
      </Link>

      <nav aria-label="Admin" className="mt-9 flex-1">
        <AdminNav counts={counts} pillId="admin-nav-pill" />
      </nav>

      <div className="border-t border-[#132B3F]/10 pt-4">
        <p className="truncate px-3 text-xs font-medium text-[#132B3F]/50">
          {email}
        </p>
        <div className="mt-2.5">
          <SignOutButton />
        </div>
      </div>
    </aside>
  );
}
