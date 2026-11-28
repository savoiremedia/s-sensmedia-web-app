import { createClient as createSupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

/**
 * Service-role client for storage uploads. Bypasses RLS — server-only,
 * never expose the key to the browser.
 *
 * Returns null when the env vars are missing instead of throwing, so a
 * deployment without `SUPABASE_SERVICE_ROLE_KEY` answers with a helpful
 * message rather than a 500.
 */
export const createServiceClient = () => {
  if (!supabaseUrl || !serviceRoleKey) return null;
  return createSupabaseClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
};
