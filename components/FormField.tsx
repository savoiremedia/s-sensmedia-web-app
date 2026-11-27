import { cn } from "cn";
import type { ReactNode } from "react";

/**
 * Label + control + error message wrapper, shared by every admin form.
 * The `id` wires the label to the control; pass the same id to the input.
 */
export default function FormField({
  id,
  label,
  required,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string | undefined;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <label
        htmlFor={id}
        className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/70 uppercase"
      >
        {label}
        {required && <span className="text-[#FF8A5C]"> *</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs font-semibold text-[#FF8A5C]">
          {error}
        </p>
      )}
    </div>
  );
}
