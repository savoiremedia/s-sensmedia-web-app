import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

/** Server-side session check for mutations. Returns null when signed out. */
export async function requireUser() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}
