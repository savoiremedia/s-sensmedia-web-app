import { and, eq, lte, or } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/middleware";

const LOGIN_PATH = "/admin/login";
const BLOG_SLUG_PATTERN = /^\/blogs\/([^/]+)\/?$/;

/** Routes where a scheduled post going live can change what is rendered. */
function showsPostState(pathname: string): boolean {
  return (
    pathname === "/" ||
    pathname === "/blogs" ||
    pathname.startsWith("/blogs/") ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  );
}

/**
 * Promote any post whose scheduled time has just passed, so `status` flips to
 * `published` without a cron job. Imported lazily for the same reason as
 * `isVisibleBlogSlug`: `lib/db` throws at module scope without DATABASE_URL.
 */
async function promoteDuePosts() {
  try {
    const { promoteDueScheduledPosts } = await import("@/lib/blogs/scheduler");
    await promoteDueScheduledPosts();
  } catch {
    // Never let scheduling bookkeeping break a request.
  }
}

/**
 * A blog slug is publicly visible when it is published, or scheduled and the
 * scheduled time has already passed — the same rule as `visiblePosts()` in
 * `lib/blogs/public.ts`.
 */
async function isVisibleBlogSlug(slug: string): Promise<boolean> {
  try {
    // Imported lazily on purpose: `lib/db` throws at module scope when
    // DATABASE_URL is missing, and the proxy must never take the site down.
    const [{ db }, { blogs }] = await Promise.all([
      import("@/lib/db"),
      import("@/lib/db/schema"),
    ]);
    const [row] = await db
      .select({ id: blogs.id })
      .from(blogs)
      .where(
        and(
          eq(blogs.slug, slug),
          or(
            eq(blogs.status, "published"),
            and(
              eq(blogs.status, "scheduled"),
              lte(blogs.publishedAt, new Date()),
            ),
          ),
        ),
      )
      .limit(1);
    return Boolean(row);
  } catch {
    // A database hiccup must not turn every article into a 404.
    return true;
  }
}

export async function proxy(request: NextRequest) {
  const { supabase, supabaseResponse } = createClient(request);
  const { pathname } = request.nextUrl;

  // A scheduled post flips to `published` the first time someone loads a page
  // that can show it. The public site already treats a due schedule as live,
  // so this only keeps the admin status/badges in sync — no cron needed.
  if (showsPostState(pathname)) {
    await promoteDuePosts();
  }

  // A missing or unpublished slug has to answer with a real 404 status. The
  // page itself calls notFound(), but by then the shell has already been
  // streamed and the response status is stuck at 200 — so the check happens
  // here, before rendering starts.
  const slugMatch = pathname.match(BLOG_SLUG_PATTERN);
  if (slugMatch) {
    const visible = await isVisibleBlogSlug(slugMatch[1]);
    if (!visible) {
      return NextResponse.rewrite(new URL("/_not-found", request.url));
    }
  }

  // Server Actions authenticate themselves (see `_lib/auth.ts`), and they run
  // on this very request — so the proxy does not repeat the session lookup for
  // them. A failed lookup here used to 500 the whole action.
  const isServerAction = request.headers.has("next-action");

  if (supabase && pathname.startsWith("/admin") && !isServerAction) {
    const user = await getUserSafely(supabase);

    const onLoginPage = pathname === LOGIN_PATH;
    const onAuthCallback = pathname.startsWith("/admin/auth");

    if (!user && !onLoginPage && !onAuthCallback) {
      const url = request.nextUrl.clone();
      url.pathname = LOGIN_PATH;
      url.search = "";
      return NextResponse.redirect(url);
    }

    if (user && onLoginPage) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/dashboard";
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}

/**
 * `supabase.auth.getUser()` does a network round-trip to GoTrue. When that
 * request fails the raw `AuthRetryableFetchError` turned every admin request
 * into a 500, so a failed lookup is treated as "not signed in".
 */
async function getUserSafely(
  supabase: NonNullable<ReturnType<typeof createClient>["supabase"]>,
) {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  } catch {
    return null;
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico)$).*)",
  ],
};
