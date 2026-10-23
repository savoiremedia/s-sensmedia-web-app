import { Lock } from "lucide-react";
import type { ReactNode } from "react";

type BrowserFrameProps = {
  url: string;
  children: ReactNode;
  className?: string;
};


export default function BrowserFrame({
  url,
  children,
  className = "",
}: BrowserFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-4xl border border-border bg-background ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-border bg-muted/40 px-4 py-3">
        <span aria-hidden="true" className="flex shrink-0 gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-foreground/25" />
          ))}
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-background px-3 py-1">
          <Lock aria-hidden="true" className="size-3 shrink-0" />
          <span className="truncate text-xs text-muted-foreground">{url}</span>
        </span>
      </div>
      {children}
    </div>
  );
}
