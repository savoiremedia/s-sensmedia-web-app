"use client";

import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

export default function SignOutButton({
  compact,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { signOut, loading } = useLogout();

  return (
    <Button
      type="button"
      onClick={signOut}
      disabled={loading}
      className={cn(
        "h-9 w-full cursor-pointer rounded-xl border border-[#132B3F]/15 bg-white px-3 text-xs font-bold tracking-[0.12em] text-[#132B3F] uppercase transition-colors hover:border-[#132B3F] hover:bg-[#132B3F] hover:text-[#FFF4DE] disabled:opacity-60",
        compact && "w-auto gap-1.5",
        className,
      )}
    >
      <LogOut aria-hidden="true" className="size-3.5" />
      {loading ? "Signing out…" : "Sign out"}
    </Button>
  );
}
