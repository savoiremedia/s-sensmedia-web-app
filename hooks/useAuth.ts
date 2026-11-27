"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { createClient } from "@/lib/supabase/client";

/** Supabase auth messages that read poorly as-is → friendlier copy. */
const AUTH_ERROR_MESSAGES: Record<string, string> = {
  "Invalid login credentials": "Email or password is incorrect.",
  "Email not confirmed": "Confirm your email first, then try again.",
};

const GENERIC_ERROR = "Something went wrong. Please try again.";

/** Sign in with email + password, then land on /admin. */
export function useLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = useCallback(
    async (email: string, password: string) => {
      setLoading(true);
      setError(null);
      try {
        const supabase = createClient();
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) {
          setError(AUTH_ERROR_MESSAGES[signInError.message] ?? GENERIC_ERROR);
          return false;
        }

        router.push("/admin");
        router.refresh();
        return true;
      } catch {
        setError(GENERIC_ERROR);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [router],
  );

  return { signIn, loading, error };
}

/** Sign out and return to the login page. */
export function useLogout() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const signOut = useCallback(async () => {
    setLoading(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }, [router]);

  return { signOut, loading };
}
