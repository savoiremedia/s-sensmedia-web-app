import type { ReactNode } from "react";
import { Suspense } from "react";
import AdminShell from "./_components/AdminShell";
import AdminShellFallback from "./_components/AdminShellFallback";

/**
 * The admin area is always request-time: live post counts, session checks and
 * the editor must never be prerendered. The request-time work lives in
 * <AdminShell>, behind a <Suspense> boundary, so Next.js can prerender this
 * shell and stream the real UI in instead of blocking the whole route.
 */
export default function AdminShellLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-svh bg-[#F7F4EC] text-[#132B3F]">
      <Suspense fallback={<AdminShellFallback />}>
        <AdminShell>{children}</AdminShell>
      </Suspense>
    </div>
  );
}
