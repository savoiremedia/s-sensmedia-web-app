"use client";

import { FileText, Paperclip, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const RESUME_ACCEPT =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

type ResumeDropProps = {
  file: File | null;
  error: string | null;
  onSelect: (file: File | null) => void;
};

export default function ResumeDrop({ file, error, onSelect }: ResumeDropProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) onSelect(dropped);
  };

  return (
    <div>
      <input
        ref={inputRef}
        id="apply-resume"
        type="file"
        accept={RESUME_ACCEPT}
        onChange={(event) => onSelect(event.target.files?.[0] ?? null)}
        className="sr-only"
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "mt-2 rounded-2xl border-2 border-dashed transition-colors duration-300",
          dragging
            ? "border-[#FF8A5C] bg-[#FF8A5C]/10"
            : error
              ? "border-[#FF8A5C] bg-[#FFF4DE]"
              : "border-[#132B3F]/25 bg-[#FFF4DE] hover:border-[#FF8A5C]/60",
        )}
      >
        {file ? (
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#132B3F] text-[#FFF4DE]">
              <FileText aria-hidden="true" className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-bold text-[#132B3F]">
                {file.name}
              </span>
              <span className="block text-[0.65rem] font-bold tracking-[0.12em] text-[#132B3F]/50 uppercase">
                {formatSize(file.size)}
              </span>
            </span>
            <button
              type="button"
              aria-label="Remove uploaded resume"
              onClick={() => {
                onSelect(null);
                if (inputRef.current) inputRef.current.value = "";
              }}
              className="-m-1.5 shrink-0 cursor-pointer rounded-full p-1.5 text-[#132B3F]/60 transition-colors hover:text-[#FF8A5C] focus-visible:ring-[3px] focus-visible:ring-[#FF8A5C]/40 outline-none"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1 px-4 py-6 text-center">
            <Upload
              aria-hidden="true"
              className={cn(
                "size-5 transition-transform duration-300",
                dragging
                  ? "-translate-y-0.5 text-[#FF8A5C]"
                  : "text-[#132B3F]/40",
              )}
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="cursor-pointer text-sm font-bold text-[#132B3F] underline-offset-4 hover:underline focus-visible:ring-[3px] focus-visible:ring-[#132B3F]/25 outline-none"
            >
              Choose a file
            </button>
            <span className="flex items-center gap-1.5 text-xs text-[#132B3F]/50">
              <Paperclip aria-hidden="true" className="size-3" />
              or drop your CV here
            </span>
          </div>
        )}
      </div>

      <p
        aria-live="polite"
        className={cn(
          "mt-1.5 text-xs",
          error ? "text-[#FF8A5C]" : "text-[#132B3F]/45",
        )}
      >
        {error ?? "PDF, DOC or DOCX — max 5 MB."}
      </p>
    </div>
  );
}
