import type { User } from "@supabase/supabase-js";
import { getSession } from "@/lib/supabase/session";

/**
 * Server-side session check for mutations. Returns null when signed out or
 * when the session could not be verified (never throws — see `getSession`).
 */
export async function requireUser(): Promise<User | null> {
  const { user } = await getSession();
  return user;
}
