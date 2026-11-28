import "server-only";

import type { User } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export type SessionResult = {
  user: User | null;
  /** False when the Supabase env vars are missing (degraded, unprotected mode). */
  configured: boolean;
  /** True when the lookup itself failed (network error / Supabase outage). */
  failed: boolean;
};

/**
 * Resolves the signed-in user without ever throwing.
 *
 * `supabase.auth.getUser()` performs a network round-trip to GoTrue. When
 * that request fails the raw `AuthRetryableFetchError` bubbled up as a 500 on
 * every admin page and server action. A failed lookup is reported as
 * `failed: true` so callers can decide what to do instead of crashing.
 */
export async function getSession(): Promise<SessionResult> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  if (!supabase) return { user: null, configured: false, failed: false };

  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();
    if (error) return { user: null, configured: true, failed: false };
    return { user, configured: true, failed: false };
  } catch {
    return { user: null, configured: true, failed: true };
  }
}
