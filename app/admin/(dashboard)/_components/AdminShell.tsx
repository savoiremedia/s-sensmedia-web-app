import { count } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { db } from "@/lib/db";
import { blogs } from "@/lib/db/schema";
import { createClient } from "@/lib/supabase/server";
import AdminMobileBar from "../../_components/AdminMobileBar";
import type { NavCounts } from "../../_components/AdminNav";
import AdminSidebar from "../../_components/AdminSidebar";

/**
 * The request-time half of the admin shell.
 *
 * It renders behind a <Suspense> boundary in the layout, so the route can
 * prerender a static shell instead of blocking on the session check. Every
 * child page is rendered *inside* this component, which keeps admin data out
 * of the prerendered shell.
 */
export default async function AdminShell({
  children,
}: {
  children: ReactNode;
}) {
  await connection();

  // Defense in depth — proxy.ts already guards /admin/*.
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  let user: { email: string | null } | null = null;
  if (supabase) {
    const {
      data: { user: loggedInUser },
    } = await supabase.auth.getUser();
    user = loggedInUser;
    if (!user) redirect("/admin/login");
  }

  const statusRows = await db
    .select({ status: blogs.status, n: count() })
    .from(blogs)
    .groupBy(blogs.status);

  const counts: NavCounts = {
    all: 0,
    draft: 0,
    scheduled: 0,
    published: 0,
    archived: 0,
  };
  for (const row of statusRows) {
    counts.all += row.n;
    counts[row.status] = row.n;
  }

  const email = user?.email ?? "";

  return (
    <>
      <AdminSidebar counts={counts} email={email} />
      <AdminMobileBar counts={counts} email={email} />

      <main className="px-4 py-6 sm:px-6 lg:ml-[264px] lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-6xl">{children}</div>
      </main>
    </>
  );
}
